import express from 'express';
import User from '../models/User.js';
import { protect,  adminOnly } from '../middleware/auth.js';
import {
  getAllIssues,
  updateIssueStatus,
  deleteIssue,
  getIssueDetails,
  getNotificationHistory,
  getNotificationStats,
  sendAdminNotification
} from '../controllers/adminController.js';

const router = express.Router();

// All routes require admin authentication
router.use(protect, adminOnly);

// Admin issue routes
router.get('/issues', getAllIssues);
router.get('/issues/:id', getIssueDetails);
router.patch('/issues/:id/status', updateIssueStatus);
router.delete('/issues/:id', deleteIssue);
// In your routes file
// router.get('/admin-data', protect, adminOnly, (req, res) => { ... });
// In your backend routes/admin.js

// @desc    Update issue status (Admin only)
// @route   PUT /api/admin/issues/:id/status
// @access  Private/Admin
router.put('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const { status, adminResponse } = req.body;
    
    const issue = await Issue.findById(req.params.id);
    
    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found'
      });
    }
    
    issue.status = status;
    if (adminResponse) {
      issue.adminResponse = adminResponse;
    }
    issue.updatedAt = Date.now();
    
    await issue.save();
    
    // Populate user info for response
    await issue.populate('user', 'name email');
    
    res.json({
      success: true,
      data: issue
    });
    
  } catch (error) {
    console.error('Error updating issue status:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// Also support PATCH for compatibility
router.patch('/:id/status', protect, adminOnly, async (req, res) => {
  // Same implementation as PUT
  const { status, adminResponse } = req.body;
  // ... same code as above
});

// In your backend admin routes, add these endpoints:

// GET /api/admin/users - Get all users
router.get('/users', protect, adminOnly, async (req, res) => {
  const users = await User.find().select('-password');
  res.json({ success: true, data: users });
});

// POST /api/admin/users - Create new user
router.post('/users', protect, adminOnly, async (req, res) => {
  const { firstName, lastName, email, phone, role, password } = req.body;
  const user = await User.create({ firstName, lastName, email, phone, role, password });
  res.json({ success: true, data: user });
});

// PATCH /api/admin/users/:id/role - Update user role
router.patch('/users/:id/role', protect, adminOnly, async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, { role: req.body.role }, { new: true });
  res.json({ success: true, data: user });
});

// PATCH /api/admin/users/:id/status - Update user status
router.patch('/users/:id/status', protect, adminOnly, async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  res.json({ success: true, data: user });
});

// PUT /api/admin/users/:id - Update user
router.put('/users/:id', protect, adminOnly, async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ success: true, data: user });
});

// DELETE /api/admin/users/:id - Delete user
router.delete('/users/:id', protect, adminOnly, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

// In your backend routes/admin.js add:
router.get('/notifications/history', protect, adminOnly, getNotificationHistory);
router.get('/notifications/stats', protect, adminOnly, getNotificationStats);
router.post('/notifications/send', protect, adminOnly, sendAdminNotification);

export default router;