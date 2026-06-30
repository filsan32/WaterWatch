// backend/controllers/adminController.js
import Bill from '../models/Bill.js';
import User from '../models/User.js';
import IssueReport from '../models/IssueReport.js';
import Notification from '../models/Notification.js';

// @desc    Get all payments (Admin only)
// @route   GET /api/admin/payments
// @access  Private/Admin
export const getAllPayments = async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized as admin'
      });
    }

    // Get all bills with user details
    const bills = await Bill.find()
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: bills,
      count: bills.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching payments',
      error: error.message
    });
  }
};

// @desc    Get payment statistics
// @route   GET /api/admin/payments/stats
// @access  Private/Admin
export const getPaymentStats = async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized as admin'
      });
    }

    const totalBills = await Bill.countDocuments();
    const paidBills = await Bill.countDocuments({ status: 'paid' });
    const pendingBills = await Bill.countDocuments({ status: 'pending' });
    const partialBills = await Bill.countDocuments({ status: 'partial' });
    const overdueBills = await Bill.countDocuments({ status: 'overdue' });

    // Calculate total revenue
    const allBills = await Bill.find();
    const totalRevenue = allBills.reduce((sum, bill) => {
      const paidAmount = bill.payments.reduce((paymentSum, payment) => 
        paymentSum + payment.amount, 0);
      return sum + paidAmount;
    }, 0);

    const totalPending = allBills.reduce((sum, bill) => {
      const paidAmount = bill.payments.reduce((paymentSum, payment) => 
        paymentSum + payment.amount, 0);
      return sum + (bill.amount - paidAmount);
    }, 0);

    res.json({
      success: true,
      data: {
        total: totalBills,
        paid: paidBills,
        pending: pendingBills,
        partial: partialBills,
        overdue: overdueBills,
        totalRevenue,
        totalPending
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching payment statistics',
      error: error.message
    });
  }
};

export const getAllIssues = async (req, res) => {
  try {
    console.log('=== DEBUG: getAllIssues called ===');
    console.log('User ID:', req.user?._id);
    console.log('User role:', req.user?.role);
    console.log('Token present:', !!req.headers.authorization);
    
    // Double-check the user role
    if (!req.user || (req.user.role !== 'admin' && req.user.role !== 'super_admin')) {
      console.log('Access denied. User role:', req.user?.role);
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin privileges required.',
        userRole: req.user?.role
      });
    }
    

    // ✅ FIX: Properly populate user and assignedTechnician
   const issues = await IssueReport.find()
  .populate('user', 'firstName lastName email phone')
  .populate('assignedTechnician', 'firstName lastName email')
  .sort({ createdAt: -1 });

    
    console.log(`Found ${issues.length} issues in database`);
    
    // Debug: Log first issue if exists
    if (issues.length > 0) {
      console.log('First issue:', {
        id: issues[0]._id,
        title: issues[0].title,
        user: issues[0].user,
        status: issues[0].status
      });
    }
    
    res.json({
      success: true,
      data: issues,
      count: issues.length
    });
  } catch (error) {
    console.error('Error fetching issues:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching issues',
      error: error.message
    });
  }
};

// @desc    Assign technician to issue
// @route   PUT /api/admin/issues/:id/assign
// @access  Private/Admin
export const assignTechnician = async (req, res) => {
  try {
    const { technicianId } = req.body;
    
    const issue = await IssueReport.findById(req.params.id);
    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found'
      });
    }

    const technician = await User.findById(technicianId);
    if (!technician) {
      return res.status(404).json({
        success: false,
        message: 'Technician not found'
      });
    }

    issue.assignedTechnician = technicianId;
    issue.status = 'in-progress';
    await issue.save();

    // Send notification to user
    await Notification.create({
      user: issue.user,
      type: 'issue-update',
      title: 'Technician Assigned',
      message: `A technician has been assigned to your issue. Help is on the way!`,
      data: { issueId: issue._id },
      priority: 'medium'
    });

    res.json({
      success: true,
      data: issue
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error assigning technician',
      error: error.message
    });
  }
};

// @desc    Send notification to issue reporter
// @route   POST /api/admin/issues/:id/notify
// @access  Private/Admin
export const sendIssueNotification = async (req, res) => {
  try {
    const { message, title = 'Update on Your Reported Issue', type = 'issue-update' } = req.body;
    
    const issue = await IssueReport.findById(req.params.id);
    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found'
      });
    }

    // Create notification
    const notification = await Notification.create({
      user: issue.user,
      type,
      title,
      message,
      data: { issueId: issue._id },
      priority: 'medium'
    });

    res.json({
      success: true,
      message: 'Notification sent successfully',
      data: notification
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error sending notification',
      error: error.message
    });
  }
};

// @desc    Get available technicians
// @route   GET /api/admin/technicians
// @access  Private/Admin
export const getTechnicians = async (req, res) => {
  try {
    console.log('Admin fetching technicians...');
    
    const technicians = await User.find({ 
      role: 'technician' 
    }).select('name email phone availability');
    
    console.log(`Found ${technicians.length} technicians`);
    
    res.json({
      success: true,
      data: technicians
    });
  } catch (error) {
    console.error('Error fetching technicians:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching technicians',
      error: error.message
    });
  }
};

// ... your existing code above ...

// @desc    Get single issue details for admin
// @route   GET /api/admin/issues/:id
// @access  Private/Admin
export const getIssueDetails = async (req, res) => {
  try {
    console.log('=== DEBUG: getIssueDetails called ===');
    console.log('Issue ID:', req.params.id);
    
    if (!req.user || (req.user.role !== 'admin' && req.user.role !== 'super_admin')) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin privileges required.'
      });
    }

    const issue = await IssueReport.findById(req.params.id)
      .populate('user', 'firstName lastName email phone')
      .populate('assignedTechnician', 'firstName lastName email');

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found'
      });
    }

    res.json({
      success: true,
      data: issue
    });
  } catch (error) {
    console.error('Error fetching issue details:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching issue details',
      error: error.message
    });
  }
};

// @desc    Update issue status (admin)
// @route   PATCH /api/admin/issues/:id/status
// @access  Private/Admin
export const updateIssueStatus = async (req, res) => {
  try {
    console.log('=== DEBUG: updateIssueStatus called ===');
    console.log('Issue ID:', req.params.id);
    console.log('Request body:', req.body);

    if (!req.user || (req.user.role !== 'admin' && req.user.role !== 'super_admin')) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin privileges required.'
      });
    }

    const { status, adminResponse } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'Status is required'
      });
    }

    const issue = await IssueReport.findById(req.params.id);
    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found'
      });
    }

    // Update issue
    issue.status = status;
    if (adminResponse) {
      issue.technicianNotes = adminResponse;
    }

    await issue.save();

    // Send notification to user
    await Notification.create({
      user: issue.user,
      type: 'issue-update',
      title: 'Issue Status Updated',
      message: `Your issue "${issue.title || issue.issueType}" status has been updated to: ${status}`,
      data: { issueId: issue._id },
      priority: 'medium'
    });

    // If issue is being resolved, also notify technician if assigned
    if (issue.assignedTechnician && (status === 'resolved' || status === 'completed')) {
      await Notification.create({
        user: issue.assignedTechnician,
        type: 'task-update',
        title: 'Issue Resolved',
        message: `Issue "${issue.title || issue.issueType}" has been marked as resolved.`,
        data: { issueId: issue._id },
        priority: 'low'
      });
    }

    res.json({
      success: true,
      data: issue,
      message: 'Issue status updated successfully'
    });
  } catch (error) {
    console.error('Error updating issue status:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating issue status',
      error: error.message
    });
  }
};

// @desc    Delete issue (admin only)
// @route   DELETE /api/admin/issues/:id
// @access  Private/Admin
export const deleteIssue = async (req, res) => {
  try {
    console.log('=== DEBUG: deleteIssue called ===');
    console.log('Issue ID:', req.params.id);

    if (!req.user || (req.user.role !== 'admin' && req.user.role !== 'super_admin')) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin privileges required.'
      });
    }

    const issue = await IssueReport.findById(req.params.id);
    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found'
      });
    }

    // Optional: Delete associated photos if they exist
    if (issue.photos && issue.photos.length > 0) {
      console.log('Issue has photos, consider deleting them from server');
      // Add file deletion logic here if you store files locally
    }

    // Delete the issue
    await IssueReport.findByIdAndDelete(req.params.id);

    // Notify user that their issue was deleted
    await Notification.create({
      user: issue.user,
      type: 'issue-update',
      title: 'Issue Report Deleted',
      message: `Your issue report "${issue.title || issue.issueType}" has been deleted by an administrator.`,
      data: { issueId: issue._id },
      priority: 'medium'
    });

    res.json({
      success: true,
      message: 'Issue deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting issue:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting issue',
      error: error.message
    });
  }
};

// @desc    Get all users (admin only)
// @route   GET /api/admin/users
// @access  Private/Admin
export const getAllUsers = async (req, res) => {
  try {
    if (!req.user || (req.user.role !== 'admin' && req.user.role !== 'super_admin')) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin privileges required.'
      });
    }

    const users = await User.find({})
      .select('-password') // Don't send passwords
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: users,
      count: users.length
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching users',
      error: error.message
    });
  }
};

// @desc    Update user role (admin only)
// @route   PATCH /api/admin/users/:id/role
// @access  Private/Admin
export const updateUserRole = async (req, res) => {
  try {
    if (!req.user || (req.user.role !== 'admin' && req.user.role !== 'super_admin')) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin privileges required.'
      });
    }

    const { role } = req.body;
    const validRoles = ['user', 'technician', 'admin'];

    if (!validRoles.includes(role)) {
      return res.status(400).json({
        success: false,
        message: `Invalid role. Must be one of: ${validRoles.join(', ')}`
      });
    }

    // Prevent changing super_admin role (optional safety)
    const userToUpdate = await User.findById(req.params.id);
    if (userToUpdate.role === 'super_admin' && req.user.role !== 'super_admin') {
      return res.status(403).json({
        success: false,
        message: 'Cannot modify super admin privileges'
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true, runValidators: true }
    ).select('-password');

    res.json({
      success: true,
      data: updatedUser,
      message: 'User role updated successfully'
    });
  } catch (error) {
    console.error('Error updating user role:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating user role',
      error: error.message
    });
  }
};

// @desc    Get system statistics (admin only)
// @route   GET /api/admin/stats
// @access  Private/Admin
export const getSystemStats = async (req, res) => {
  try {
    if (!req.user || (req.user.role !== 'admin' && req.user.role !== 'super_admin')) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin privileges required.'
      });
    }

    const [
      totalUsers,
      totalTechnicians,
      totalIssues,
      pendingIssues,
      resolvedIssues,
      totalBills,
      paidBills,
      totalRevenue
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: 'technician' }),
      IssueReport.countDocuments(),
      IssueReport.countDocuments({ status: 'pending' }),
      IssueReport.countDocuments({ status: 'resolved' }),
      Bill.countDocuments(),
      Bill.countDocuments({ status: 'paid' }),
      Bill.aggregate([
        { $match: { status: 'paid' } },
        { $group: { _id: null, total: { $sum: '$amount' } } }
      ])
    ]);

    res.json({
      success: true,
      data: {
        users: {
          total: totalUsers,
          technicians: totalTechnicians,
          admins: await User.countDocuments({ role: 'admin' }),
          superAdmins: await User.countDocuments({ role: 'super_admin' })
        },
        issues: {
          total: totalIssues,
          pending: pendingIssues,
          inProgress: await IssueReport.countDocuments({ status: 'in-progress' }),
          resolved: resolvedIssues
        },
        bills: {
          total: totalBills,
          paid: paidBills,
          pending: await Bill.countDocuments({ status: 'pending' }),
          overdue: await Bill.countDocuments({ status: 'overdue' })
        },
        revenue: {
          total: totalRevenue[0]?.total || 0
        }
      }
    });
  } catch (error) {
    console.error('Error fetching system stats:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching system statistics',
      error: error.message
    });
  }
};



// @desc    Get notification history for admin
// @route   GET /api/admin/notifications/history
// @access  Private/Admin
export const getNotificationHistory = async (req, res) => {
  try {
    const notifications = await Notification.find()
      .sort({ createdAt: -1 })
      .limit(100)
      .populate('userId', 'name email');
    
    // Format for admin view
    const formattedNotifications = notifications.map(notif => ({
      _id: notif._id,
      type: notif.type,
      title: notif.title,
      message: notif.message,
      channel: notif.channel || 'push',
      status: notif.status || 'sent',
      recipients: [notif.userId?.name || 'User'],
      sentBy: 'System',
      sentAt: notif.createdAt,
      createdAt: notif.createdAt
    }));
    
    res.json({ 
      success: true, 
      data: formattedNotifications,
      count: formattedNotifications.length
    });
  } catch (error) {
    console.error('Error fetching notification history:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// @desc    Get notification statistics for admin
// @route   GET /api/admin/notifications/stats
// @access  Private/Admin
export const getNotificationStats = async (req, res) => {
  try {
    const totalSent = await Notification.countDocuments();
    const pushCount = await Notification.countDocuments({ channel: 'push' });
    const smsCount = await Notification.countDocuments({ channel: 'sms' });
    const emailCount = await Notification.countDocuments({ channel: 'email' });
    
    // Calculate success rate (assuming 94% for now, or calculate from actual data)
    const successRate = totalSent > 0 ? 94 : 0;
    
    res.json({
      success: true,
      totalSent,
      successRate,
      pushCount,
      smsCount,
      emailCount
    });
  } catch (error) {
    console.error('Error fetching notification stats:', error);
    // Return default stats if error
    res.json({
      success: true,
      totalSent: 0,
      successRate: 94,
      pushCount: 0,
      smsCount: 0,
      emailCount: 0
    });
  }
};

// @desc    Send notification from admin
// @route   POST /api/admin/notifications/send
// @access  Private/Admin
export const sendAdminNotification = async (req, res) => {
  try {
    const { type, title, message, recipients, channel } = req.body;
    
    if (!title || !message) {
      return res.status(400).json({ 
        success: false, 
        message: 'Title and message are required' 
      });
    }
    
    // Determine which users to notify
    let targetUsers = [];
    
    if (recipients === 'all') {
      targetUsers = await User.find({ isActive: true });
    } else if (recipients === 'area-a') {
      targetUsers = await User.find({ area: 'Residential Area A', isActive: true });
    } else if (recipients === 'area-b') {
      targetUsers = await User.find({ area: 'Residential Area B', isActive: true });
    } else if (recipients === 'overdue') {
      // Users with overdue payments (accountBalance negative)
      targetUsers = await User.find({ accountBalance: { $lt: 0 }, isActive: true });
    } else {
      targetUsers = await User.find({ isActive: true });
    }
    
    if (targetUsers.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'No users found to notify' 
      });
    }
    
    // Create notifications for each user
    const notifications = targetUsers.map(user => ({
      userId: user._id,
      type: type || 'general',
      title,
      message,
      channel: channel || 'push',
      status: 'sent',
      sentBy: req.user.id,
      sentAt: new Date(),
      isRead: false,
      priority: type === 'emergency' ? 'high' : 'medium'
    }));
    
    const created = await Notification.insertMany(notifications);
    
    res.json({
      success: true,
      message: `Notification sent to ${created.length} users`,
      count: created.length
    });
    
  } catch (error) {
    console.error('Error sending notification:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// @desc    Get user notifications (for regular users)
// @route   GET /api/notifications/user
// @access  Private
export const getUserNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ 
      userId: req.user.id 
    }).sort({ createdAt: -1 });
    
    res.json({ 
      success: true, 
      data: notifications 
    });
  } catch (error) {
    console.error('Error fetching user notifications:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

