import IssueReport from '../models/IssueReport.js';
import Notification from '../models/Notification.js';
import User from '../models/User.js';
import fs from 'fs';
import path from 'path';

// @desc    Get user's issues
// @route   GET /api/issues
// @access  Private
export const getIssues = async (req, res) => {
  try {
    console.log('Fetching issues for user:', req.user.id);
    
    const issues = await IssueReport.find({ user: req.user.id })
      .sort({ createdAt: -1 });
    
    console.log(`Found ${issues.length} issues`);
    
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

// @desc    Get single issue
// @route   GET /api/issues/:id
// @access  Private
// export const getIssue = async (req, res) => {
//   try {
//     const issueId = req.params.id;
//     console.log('=== GET SINGLE ISSUE ===');
//     console.log('Issue ID:', issueId);
//     console.log('User ID:', req.user.id);
//     console.log('User Role:', req.user.role);
    
//     // Validate ObjectId format
//     if (!issueId.match(/^[0-9a-fA-F]{24}$/)) {
//       console.log('Invalid ID format');
//       return res.status(400).json({
//         success: false,
//         message: 'Invalid issue ID format'
//       });
//     }
    
//     const issue = await IssueReport.findById(issueId);

// if (!issue) {
//   return res.status(404).json({
//     success: false,
//     message: 'Issue not found'
//   });
// }

// // ✅ HERE is where you paste the fix
// const userId = req.user._id 
//   ? req.user._id.toString() 
//   : req.user.id;

// const isOwner = issue.user.toString() === userId;
// const isAdmin = req.user.role === 'admin';

// if (!isOwner && !isAdmin) {
//   return res.status(403).json({
//     success: false,
//     message: 'Not authorized to access this issue'
//   });
// }

// // continue normally
// res.json({
//   success: true,
//   data: issue
// });
//   } catch (error) {
//     console.error('Error in getIssue:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching issue',
//       error: error.message
//     });
//   }
// };

// In your backend controllers/issueController.js
// Fix the getIssue function:

export const getIssue = async (req, res) => {
  try {
    const issueId = req.params.id;
    console.log('=== GET SINGLE ISSUE ===');
    console.log('Issue ID:', issueId);
    console.log('User ID:', req.user.id);
    console.log('User Role:', req.user.role);
    
    // Validate ObjectId format
    if (!issueId.match(/^[0-9a-fA-F]{24}$/)) {
      console.log('Invalid ID format');
      return res.status(400).json({
        success: false,
        message: 'Invalid issue ID format'
      });
    }
    
    const issue = await IssueReport.findById(issueId);

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found'
      });
    }

    // ✅ FIXED: Use req.user.id (not req.user._id)
    const userId = req.user.id;  // Changed from req.user._id
    const isOwner = issue.user.toString() === userId;
    const isAdmin = req.user.role === 'admin' || req.user.role === 'super_admin';

    console.log('Is owner:', isOwner);
    console.log('Is admin:', isAdmin);
    console.log('Issue user:', issue.user.toString());
    console.log('Current user:', userId);

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this issue'
      });
    }

    res.json({
      success: true,
      data: issue
    });
    
  } catch (error) {
    console.error('Error in getIssue:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching issue',
      error: error.message
    });
  }
};

// @desc    Create issue report
// @route   POST /api/issues
// @access  Private
export const createIssue = async (req, res) => {
  try {
    console.log('Creating issue with data:', req.body);
    console.log('User ID:', req.user.id);
    console.log('Files:', req.files);

    const { issueType, description, location, priority, title } = req.body;
    
    // Validate required fields
    if (!issueType || !description) {
      return res.status(400).json({
        success: false,
        message: 'Issue type and description are required'
      });
    }

    const issueData = {
      user: req.user.id,
      issueType,
      description,
      priority: priority || 'medium',
      title: title || issueType,
      status: 'pending'
    };

    // Handle location if provided
    if (location && location.trim()) {
      issueData.location = location;
    }

    // Handle file uploads
    if (req.files && req.files.length > 0) {
      issueData.photos = req.files.map(file => ({
        url: `/uploads/${file.filename}`,
        filename: file.filename
      }));
    }

    console.log('Creating issue with data:', issueData);

    const issue = await IssueReport.create(issueData);
    
    console.log('Issue created successfully:', issue._id);

    // Create notification
  await Notification.create({
  userId: req.user.id,
  type: 'issue-update',  // Make sure this is exactly 'issue-update'
  title: 'Issue Reported Successfully',
  message: `Your ${issueType} issue has been reported and is under review.`,
  data: { issueId: issue._id.toString() },  // Store as string
  priority: 'medium'
});

    res.status(201).json({
      success: true,
      data: issue,
      message: 'Issue reported successfully'
    });
  } catch (error) {
    console.error('Error creating issue:', error);
    
    // Clean up uploaded files if error occurs
    if (req.files) {
      req.files.forEach(file => {
        if (fs.existsSync(file.path)) {
          fs.unlinkSync(file.path);
        }
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Error creating issue',
      error: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};

// @desc    Update issue status
// @route   PUT /api/issues/:id/status
// @access  Private (Admin/Technician)
export const updateIssueStatus = async (req, res) => {
  try {
    const { status, technicianNotes, adminResponse } = req.body; // ✅ ADD THIS

    const issue = await IssueReport.findById(req.params.id);
    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found'
      });
    }

    const isAdmin = req.user.role === 'admin';
    const isAssignedTechnician = issue.assignedTechnician && 
      issue.assignedTechnician.toString() === req.user.id;

    if (!isAdmin && !isAssignedTechnician) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    issue.status = status;

    if (technicianNotes) {
      issue.technicianNotes = technicianNotes;
    }

    // ✅ ADD THIS BLOCK
    if (adminResponse && adminResponse.trim() !== '') {
      issue.adminResponse = adminResponse;
      issue.adminRespondedAt = new Date();
    }

    await issue.save();

    // Create notification for user
    await Notification.create({
  userId: issue.user,
  type: 'issue-update',
  title: 'Issue Status Updated',
  message: adminResponse && adminResponse.trim() !== ''
    ? adminResponse
    : `Your issue status has been updated to: ${status}`,
  data: { issueId: issue._id.toString() },
  priority: 'high'
});
    res.json({
      success: true,
      data: issue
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

// Test endpoint (you can remove this if not needed)
export const testSimple = async (req, res) => {
  try {
    console.log('Test endpoint called with:', req.body);
    
    const { issueType, description, priority, title } = req.body;
    
    if (!issueType || !description) {
      return res.status(400).json({
        success: false,
        message: 'Issue type and description are required'
      });
    }
    
    // Create issue without photos
    const issue = await IssueReport.create({
      user: req.user.id,
      issueType,
      description,
      priority: priority || 'medium',
      title: title || issueType,
      status: 'pending'
    });
    
    res.json({
      success: true,
      data: issue,
      message: 'Test issue created successfully'
    });
  } catch (error) {
    console.error('Test endpoint error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// export const testSimple = async (req, res) => {
//   try {
//     console.log('Test endpoint called with:', req.body);

//     const { issueType, description, priority, title } = req.body;

//     if (!issueType || !description) {
//       return res.status(400).json({
//         success: false,
//         message: 'Issue type and description are required'
//       });
//     }

//     const issue = await IssueReport.create({
//       user: req.user.id,
//       issueType,
//       description,
//       priority: priority || 'medium',
//       title: title || issueType,
//       status: 'pending'
//     });

//     res.json({
//       success: true,
//       data: issue,
//       message: 'Test issue created successfully'
//     });
//   } catch (error) {
//     console.error('Test endpoint error:', error);
//     res.status(500).json({
//       success: false,
//       error: error.message
//     });
//   }
// };


// const updatedIssue = await Issue.findByIdAndUpdate(
//   req.params.id,
//   { status, adminResponse, updatedAt: Date.now() },
//   { new: true }
// );

// await Notification.create({
//   user: updatedIssue.user,
//   title: `Issue ${status}`,
//   message: adminResponse || `Your issue status has been updated to ${status}`,
//   type: 'issue-update',
//   data: { issueId: updatedIssue._id },
//   priority: 'high'
// });
