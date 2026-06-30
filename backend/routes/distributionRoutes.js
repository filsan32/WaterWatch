import express from 'express';
import Notification from '../models/Notification.js';
import User from '../models/User.js';
import DistributionSchedule from '../models/DistributionSchedule.js';
import { protect, adminOnly } from '../middleware/auth.js';
import {
  getAllSchedules,
  getScheduleById,
  createSchedule,
  updateSchedule,
  updateScheduleStatus,
  deleteSchedule,
  sendAreaNotifications,
  getAIPredictions
} from '../controllers/distributionController.js';

const router = express.Router();

router.use(protect, adminOnly);

router.get('/predictions', getAIPredictions);
router.get('/schedules', getAllSchedules);
router.post('/schedules', createSchedule);
router.post('/schedules/:id/notify', sendAreaNotifications);
router.post('/schedules/:id/notify', protect, adminOnly, async (req, res) => {
  try {
    const schedule = await DistributionSchedule.findById(req.params.id);

    if (!schedule) {
      return res.status(404).json({ message: 'Schedule not found' });
    }

    const users = await User.find({ area: schedule.target });

    const notifications = users.map(user => ({
      userId: user._id,
      type: 'water-distribution',
      title: `Water Distribution: ${schedule.title}`,
      message: `Water will be distributed in ${schedule.target}`,
      data: { scheduleId: schedule._id },
      priority: 'high',
      isRead: false
    }));

    await Notification.insertMany(notifications);

    res.json({
      success: true,
      message: 'Notifications sent successfully',
      notifiedCount: users.length
    });

  } catch (error) {
    console.error('Notify error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});
router.patch('/schedules/:id/status', updateScheduleStatus);
router.get('/schedules/:id', getScheduleById);
router.put('/schedules/:id', updateSchedule);
router.delete('/schedules/:id', deleteSchedule);

// In your distributionRoutes.js, add this test endpoint:

router.post('/test-notify-all', protect, adminOnly, async (req, res) => {
  try {
    const users = await User.find({ isActive: true });
    
    const notifications = users.map(user => ({
      userId: user._id,
      type: 'water-distribution',
      title: 'Test Water Distribution Notification',
      message: 'This is a test notification for water distribution system.',
      data: { test: true },
      priority: 'high',
      isRead: false
    }));
    
    await Notification.insertMany(notifications);
    
    res.json({ 
      success: true, 
      message: `Test notification sent to ${users.length} users`,
      count: users.length
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;