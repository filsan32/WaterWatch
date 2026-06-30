// routes/notificationRoutes.js
import express from 'express'
import { 
  createNotification,
  getNotifications, 
  markAsRead, 
  markAllAsRead 
} from '../controllers/notificationController.js'
import { protect, admin } from '../middleware/auth.js';

const router = express.Router()

// User routes (require user authentication)
router.get('/user', protect, getNotifications)
router.put('/user/:id/read', protect, markAsRead)
router.put('/user/read-all', protect, markAllAsRead)

// Admin routes for creating notifications (require admin authentication)
router.post('/admin/create', protect, admin, createNotification);

router.get('/notifications/user', protect, async (req, res) => {
  try {
    res.json([]); // temporary empty notifications
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router