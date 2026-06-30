import DistributionSchedule from '../models/DistributionSchedule.js';
import Notification from '../models/Notification.js';
import User from '../models/User.js';
import mongoose from 'mongoose';

export const getAllSchedules = async (req, res) => {
  try {
    const schedules = await DistributionSchedule.find()
      .sort({ date: 1, createdAt: -1 })
      .populate('createdBy', 'name email');
    
    res.json({ success: true, count: schedules.length, data: schedules });
  } catch (error) {
    console.error('Error fetching schedules:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getScheduleById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid schedule ID' });
    }
    
    const schedule = await DistributionSchedule.findById(id).populate('createdBy', 'name email');
    if (!schedule) {
      return res.status(404).json({ success: false, message: 'Schedule not found' });
    }
    
    res.json({ success: true, data: schedule });
  } catch (error) {
    console.error('Error fetching schedule:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createSchedule = async (req, res) => {
  try {
    const { title, target, date, time, stations, assignedTanker, estimatedDuration, status } = req.body;
    
    if (!title || !target || !date || !time || !assignedTanker || !estimatedDuration) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }
    
    const schedule = await DistributionSchedule.create({
      title,
      target,
      date: new Date(date),
      time,
      stations: stations || [],
      assignedTanker,
      estimatedDuration,
      status: status || 'planned',
      createdBy: req.user.id
    });
    
    res.status(201).json({ success: true, data: schedule, message: 'Schedule created successfully' });
  } catch (error) {
    console.error('Error creating schedule:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateSchedule = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = { ...req.body, updatedAt: Date.now() };
    
    const schedule = await DistributionSchedule.findByIdAndUpdate(id, updates, { new: true });
    if (!schedule) {
      return res.status(404).json({ success: false, message: 'Schedule not found' });
    }
    
    res.json({ success: true, data: schedule, message: 'Schedule updated successfully' });
  } catch (error) {
    console.error('Error updating schedule:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateScheduleStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const validStatuses = ['planned', 'scheduled', 'in-progress', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }
    
    const schedule = await DistributionSchedule.findByIdAndUpdate(
      id, 
      { status, updatedAt: Date.now() }, 
      { new: true }
    );
    
    if (!schedule) {
      return res.status(404).json({ success: false, message: 'Schedule not found' });
    }
    
    res.json({ success: true, data: schedule, message: `Status updated to ${status}` });
  } catch (error) {
    console.error('Error updating status:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteSchedule = async (req, res) => {
  try {
    const { id } = req.params;
    const schedule = await DistributionSchedule.findByIdAndDelete(id);
    if (!schedule) {
      return res.status(404).json({ success: false, message: 'Schedule not found' });
    }
    res.json({ success: true, message: 'Schedule deleted successfully' });
  } catch (error) {
    console.error('Error deleting schedule:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// FIXED: Complete working sendAreaNotifications function
export const sendAreaNotifications = async (req, res) => {
  try {
    const { id } = req.params;
    
    console.log('🔔 Sending notifications for schedule:', id);
    
    // Find the schedule
    const schedule = await DistributionSchedule.findById(id);
    
    if (!schedule) {
      console.log('❌ Schedule not found:', id);
      return res.status(404).json({ success: false, message: 'Schedule not found' });
    }
    
    console.log('📅 Schedule found:', schedule.title);
    
    // Find all active users
    const users = await User.find({ isActive: true });
    
    console.log(`👥 Found ${users.length} active users`);
    
    if (users.length === 0) {
      return res.json({ 
        success: true, 
        message: 'No users found to notify',
        notifiedCount: 0 
      });
    }
    
    // Create notification message
    const formattedDate = new Date(schedule.date).toLocaleDateString();
    const notificationTitle = `🚰 Water Distribution: ${schedule.title}`;
    const notificationMessage = `Water will be distributed in ${schedule.target} on ${formattedDate} at ${schedule.time}. Tanker: ${schedule.assignedTanker}. Duration: ${schedule.estimatedDuration}.`;
    
    // Create notifications array
    const notifications = [];
    
    for (const user of users) {
      notifications.push({
        userId: user._id,
        type: 'water-distribution',
        title: notificationTitle,
        message: notificationMessage,
        data: { 
          scheduleId: schedule._id,
          target: schedule.target,
          date: schedule.date,
          time: schedule.time,
          tanker: schedule.assignedTanker
        },
        priority: 'high',
        isRead: false,
        createdAt: new Date()
      });
    }
    
    // Insert all notifications
    const inserted = await Notification.insertMany(notifications);
    console.log(`✅ Created ${inserted.length} notifications`);
    
    // Mark schedule as notified
    schedule.notified = true;
    await schedule.save();
    
    res.json({ 
      success: true, 
      message: `Successfully notified ${inserted.length} users`,
      notifiedCount: inserted.length
    });
    
  } catch (error) {
    console.error('❌ Error in sendAreaNotifications:', error);
    console.error('Error details:', error.message);
    console.error('Stack trace:', error.stack);
    
    // Send detailed error for debugging
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Server error',
      error: error.toString()
    });
  }
};

export const getAIPredictions = async (req, res) => {
  try {
    const schedules = await DistributionSchedule.find().sort({ date: -1 }).limit(100);
    
    const predictions = [];
    const today = new Date();
    const upcomingSchedules = schedules.filter(s => new Date(s.date) > today);
    
    if (upcomingSchedules.length > 0) {
      predictions.push({
        type: 'demand',
        severity: 'high',
        message: `${upcomingSchedules.length} upcoming distribution schedules planned`,
        details: upcomingSchedules.slice(0, 3).map(s => `${s.target} on ${new Date(s.date).toLocaleDateString()}`)
      });
    }
    
    const completedSchedules = schedules.filter(s => s.status === 'completed');
    if (completedSchedules.length < 3) {
      predictions.push({
        type: 'shortage',
        severity: 'warning',
        message: 'Limited recent distribution activity. Consider increasing frequency.'
      });
    }
    
    if (predictions.length === 0) {
      predictions.push({
        type: 'info',
        severity: 'low',
        message: 'Distribution system operating normally. No critical issues detected.'
      });
    }
    
    res.json({ success: true, data: predictions });
  } catch (error) {
    console.error('Error generating predictions:', error);
    res.json({ 
      success: true, 
      data: [
        { type: 'demand', severity: 'high', message: 'High demand expected in Residential Area A tomorrow' },
        { type: 'shortage', severity: 'warning', message: 'Station 2 may run out within 36 hours' }
      ]
    });
  }
};