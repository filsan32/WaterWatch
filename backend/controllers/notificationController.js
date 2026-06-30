// controllers/notificationController.js
import Notification from '../models/Notification.js';

// Create notification (Admin only)
export const createNotification = async (req, res) => {
  try {
    const { userId, title, message, type, data, priority } = req.body;
    
    // Validate required fields
    if (!userId || !title || !message) {
      return res.status(400).json({ 
        success: false, 
        message: 'Missing required fields: userId, title, message' 
      });
    }
    
    const notification = new Notification({
      userId,  // Make sure this matches the schema
      title,
      message,
      type: type || 'issue-update',
      data: data || {},
      priority: priority || 'high',
      isRead: false
    });
    
    await notification.save();
    
    console.log('Notification created successfully for user:', userId);
    
    res.status(201).json({ 
      success: true, 
      data: notification 
    });
  } catch (error) {
    console.error('Error creating notification:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to create notification',
      error: error.message 
    });
  }
};

// Get user notifications
export const getNotifications = async (req, res) => {
  try {
    const userId = req.user._id;
    
    const notifications = await Notification.find({ userId })
      .sort({ createdAt: -1 })
      .limit(100);
    
    const unreadCount = await Notification.countDocuments({ 
      userId, 
      isRead: false 
    });
    
    res.status(200).json({ 
      success: true, 
      data: notifications,
      unreadCount
    });
  } catch (error) {
    console.error('Error fetching notifications:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch notifications' 
    });
  }
};

// Mark notification as read
export const markAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;
    
    const notification = await Notification.findOneAndUpdate(
      { _id: id, userId },
      { isRead: true },
      { new: true }
    );
    
    if (!notification) {
      return res.status(404).json({ 
        success: false, 
        message: 'Notification not found' 
      });
    }
    
    res.status(200).json({ 
      success: true, 
      data: notification 
    });
  } catch (error) {
    console.error('Error marking notification as read:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to mark as read' 
    });
  }
};

// Mark all notifications as read
export const markAllAsRead = async (req, res) => {
  try {
    const userId = req.user._id;
    
    await Notification.updateMany(
      { userId, isRead: false },
      { isRead: true }
    );
    
    res.status(200).json({ 
      success: true, 
      message: 'All notifications marked as read' 
    });
  } catch (error) {
    console.error('Error marking all as read:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to mark all as read' 
    });
  }
};