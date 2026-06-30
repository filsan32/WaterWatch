// src/pages/admin/NotificationsManagement.jsx
import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const NotificationsManagement = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalSent: 0,
    successRate: 0,
    pushCount: 0,
    smsCount: 0
  });
  
  const [newNotification, setNewNotification] = useState({
    type: 'general',
    title: '',
    message: '',
    recipients: 'all',
    channel: 'push'
  });

  const getAuthHeaders = () => {
    const token = localStorage.getItem('adminToken') || localStorage.getItem('token');
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  };

  // Fetch notification history
  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/notifications/admin/history', {
        headers: getAuthHeaders()
      });
      
      if (response.ok) {
        const data = await response.json();
        setNotifications(data.data || []);
      }
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch notification stats
  const fetchStats = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/notifications/admin/stats', {
        headers: getAuthHeaders()
      });
      
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      } else {
        // Mock stats if API not ready
        setStats({
          totalSent: 1248,
          successRate: 94,
          pushCount: 763,
          smsCount: 485
        });
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
      setStats({
        totalSent: 1248,
        successRate: 94,
        pushCount: 763,
        smsCount: 485
      });
    }
  };

  useEffect(() => {
    fetchNotifications();
    fetchStats();
  }, []);

  // Send notification to backend
  const sendNotification = async () => {
    if (!newNotification.title || !newNotification.message) {
      toast.error('Please fill in title and message');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/notifications/admin/send', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(newNotification)
      });

      if (response.ok) {
        toast.success('Notification sent successfully!');
        setNewNotification({
          type: 'general',
          title: '',
          message: '',
          recipients: 'all',
          channel: 'push'
        });
        fetchNotifications();
        fetchStats();
      } else {
        const error = await response.json();
        toast.error(error.message || 'Failed to send notification');
      }
    } catch (error) {
      console.error('Error sending notification:', error);
      toast.error('Failed to send notification');
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'issue-update': return 'bg-blue-100 text-blue-800';
      case 'payment-reminder': return 'bg-green-100 text-green-800';
      case 'maintenance': return 'bg-yellow-100 text-yellow-800';
      case 'water-quality': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getChannelIcon = (channel) => {
    switch (channel) {
      case 'push': return 'fas fa-bell';
      case 'sms': return 'fas fa-comment-sms';
      case 'email': return 'fas fa-envelope';
      default: return 'fas fa-bell';
    }
  };

  if (loading && notifications.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 w-full">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Notifications Management</h1>
            <p className="text-gray-600">Send updates and alerts to community users</p>
          </div>
        </div>
      </div>

      {/* Send New Notification */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Send New Notification</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
            <select
              value={newNotification.type}
              onChange={(e) => setNewNotification({...newNotification, type: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="general">General</option>
              <option value="issue-update">Issue Update</option>
              <option value="payment-reminder">Payment Reminder</option>
              <option value="maintenance">Maintenance Alert</option>
              <option value="water-quality">Water Quality</option>
              <option value="emergency">Emergency</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Recipients</label>
            <select
              value={newNotification.recipients}
              onChange={(e) => setNewNotification({...newNotification, recipients: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Users</option>
              <option value="area-a">Area A Residents</option>
              <option value="area-b">Area B Residents</option>
              <option value="overdue">Users with Overdue Payments</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Channel</label>
            <select
              value={newNotification.channel}
              onChange={(e) => setNewNotification({...newNotification, channel: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="push">Push Notification</option>
              <option value="sms">SMS</option>
              <option value="email">Email</option>
              <option value="all">All Channels</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
            <input
              type="text"
              placeholder="Notification title..."
              value={newNotification.title}
              onChange={(e) => setNewNotification({...newNotification, title: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
            <textarea
              rows="3"
              placeholder="Notification message..."
              value={newNotification.message}
              onChange={(e) => setNewNotification({...newNotification, message: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>
        </div>

        <div className="flex justify-end mt-4">
          <button
            onClick={sendNotification}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            <i className="fas fa-paper-plane mr-2"></i>
            Send Notification
          </button>
        </div>
      </div>

      {/* Notification History */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Notification History</h3>
        <div className="space-y-4">
          {notifications.length === 0 ? (
            <div className="text-center py-8 text-gray-500">No notifications sent yet</div>
          ) : (
            notifications.map((notification) => (
              <div key={notification._id || notification.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(notification.type)}`}>
                      {notification.type?.replace('-', ' ')}
                    </span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      notification.status === 'sent' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {notification.status || 'sent'}
                    </span>
                    <span className="text-sm text-gray-500">
                      <i className={`${getChannelIcon(notification.channel)} mr-1`}></i>
                      {notification.channel}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">
                    {new Date(notification.sentAt || notification.createdAt).toLocaleString()}
                  </span>
                </div>

                <h4 className="font-semibold text-gray-800 mb-2">{notification.title}</h4>
                <p className="text-gray-600 mb-3">{notification.message}</p>

                <div className="flex justify-between items-center text-sm text-gray-500">
                  <div>
                    <span>To: {notification.recipients?.join(', ') || 'All Users'}</span>
                    <span className="mx-2">•</span>
                    <span>By: {notification.sentBy || 'System'}</span>
                  </div>
                  <button className="text-blue-600 hover:text-blue-700 font-medium">
                    Resend
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Notification Statistics */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Notification Statistics</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <p className="text-2xl font-bold text-blue-600">{stats.totalSent}</p>
            <p className="text-sm text-blue-700">Total Sent</p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <p className="text-2xl font-bold text-green-600">{stats.successRate}%</p>
            <p className="text-sm text-green-700">Success Rate</p>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <p className="text-2xl font-bold text-purple-600">{stats.pushCount}</p>
            <p className="text-sm text-purple-700">Push Notifications</p>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <p className="text-2xl font-bold text-orange-600">{stats.smsCount}</p>
            <p className="text-sm text-orange-700">SMS Sent</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationsManagement;