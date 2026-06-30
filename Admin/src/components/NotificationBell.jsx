import React, { useState, useEffect, useRef } from 'react';
import { Bell, Check, Trash2 } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-hot-toast';

const NotificationBell = ({ variant = 'user' }) => {
  const [notifications, setNotifications] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const dropdownRef = useRef(null);

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 30000); // Poll every 30 seconds
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await axios.get('/api/notifications');
      setNotifications(response.data.notifications);
      setUnreadCount(response.data.unreadCount);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  };

  const markAsRead = async (notificationId) => {
    try {
      await axios.patch(`/api/notifications/${notificationId}/read`);
      setNotifications(prev => prev.map(n => 
        n.id === notificationId ? { ...n, read: true } : n
      ));
      setUnreadCount(prev => prev - 1);
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const markAllAsRead = async () => {
    try {
      await axios.post('/api/notifications/mark-all-read');
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
      setUnreadCount(0);
      toast.success('All notifications marked as read');
    } catch (error) {
      toast.error('Failed to mark notifications as read');
    }
  };

  const deleteNotification = async (notificationId) => {
    try {
      await axios.delete(`/api/notifications/${notificationId}`);
      setNotifications(prev => prev.filter(n => n.id !== notificationId));
      setUnreadCount(prev => prev - 1);
    } catch (error) {
      toast.error('Failed to delete notification');
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'report': return '📋';
      case 'alert': return '🚨';
      case 'system': return '⚙️';
      case 'water': return '💧';
      case 'success': return '✅';
      default: return '🔔';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'alert': return 'text-red-500';
      case 'report': return 'text-blue-500';
      case 'system': return 'text-gray-500';
      case 'water': return 'text-green-500';
      default: return 'text-yellow-500';
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`relative p-2 rounded-lg hover:bg-gray-100 ${
          variant === 'admin' ? 'hover:bg-gray-800 text-white' : ''
        }`}
      >
        <Bell size={22} />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className={`absolute right-0 mt-2 w-96 rounded-xl shadow-xl z-50 ${
          variant === 'admin' 
            ? 'bg-gray-800 border border-gray-700' 
            : 'bg-white border border-gray-200'
        }`}>
          {/* Header */}
          <div className={`p-4 border-b ${
            variant === 'admin' ? 'border-gray-700' : 'border-gray-200'
          }`}>
            <div className="flex justify-between items-center">
              <h3 className={`font-bold ${
                variant === 'admin' ? 'text-white' : 'text-gray-900'
              }`}>
                Notifications
              </h3>
              <div className="flex items-center space-x-2">
                {notifications.some(n => !n.read) && (
                  <button
                    onClick={markAllAsRead}
                    className={`text-sm ${
                      variant === 'admin' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Mark all as read
                  </button>
                )}
                <span className={`text-sm ${
                  variant === 'admin' ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  {notifications.length} total
                </span>
              </div>
            </div>
          </div>

          {/* Notifications List */}
          <div className="max-h-96 overflow-y-auto">
            {notifications.length > 0 ? (
              notifications.map(notification => (
                <div
                  key={notification.id}
                  className={`p-4 border-b ${
                    variant === 'admin' 
                      ? 'border-gray-700 hover:bg-gray-700/50' 
                      : 'border-gray-100 hover:bg-gray-50'
                  } ${!notification.read ? (variant === 'admin' ? 'bg-gray-800' : 'bg-blue-50/50') : ''}`}
                >
                  <div className="flex items-start space-x-3">
                    <div className={`text-2xl ${getNotificationColor(notification.type)}`}>
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <p className={`font-medium ${
                          variant === 'admin' ? 'text-white' : 'text-gray-900'
                        }`}>
                          {notification.title}
                        </p>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => markAsRead(notification.id)}
                            className={`p-1 rounded ${
                              variant === 'admin' 
                                ? 'hover:bg-gray-600 text-gray-300' 
                                : 'hover:bg-gray-200 text-gray-500'
                            }`}
                            title="Mark as read"
                          >
                            <Check size={14} />
                          </button>
                          <button
                            onClick={() => deleteNotification(notification.id)}
                            className={`p-1 rounded ${
                              variant === 'admin' 
                                ? 'hover:bg-gray-600 text-gray-300' 
                                : 'hover:bg-gray-200 text-gray-500'
                            }`}
                            title="Delete"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                      <p className={`mt-1 text-sm ${
                        variant === 'admin' ? 'text-gray-300' : 'text-gray-600'
                      }`}>
                        {notification.message}
                      </p>
                      <div className="flex justify-between items-center mt-2">
                        <span className={`text-xs ${
                          variant === 'admin' ? 'text-gray-400' : 'text-gray-500'
                        }`}>
                          {new Date(notification.createdAt).toLocaleTimeString([], { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </span>
                        {!notification.read && (
                          <span className={`w-2 h-2 rounded-full ${
                            notification.priority === 'high' ? 'bg-red-500' : 'bg-blue-500'
                          }`} />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center">
                <Bell size={48} className={`mx-auto mb-4 ${
                  variant === 'admin' ? 'text-gray-600' : 'text-gray-400'
                }`} />
                <p className={variant === 'admin' ? 'text-gray-400' : 'text-gray-600'}>
                  No notifications yet
                </p>
                <p className={`text-sm mt-1 ${
                  variant === 'admin' ? 'text-gray-500' : 'text-gray-500'
                }`}>
                  You're all caught up!
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className={`p-4 border-t ${
            variant === 'admin' ? 'border-gray-700' : 'border-gray-200'
          }`}>
            <a
              href="/notifications"
              className={`block text-center font-medium ${
                variant === 'admin' 
                  ? 'text-blue-400 hover:text-blue-300' 
                  : 'text-blue-600 hover:text-blue-800'
              }`}
              onClick={() => setIsOpen(false)}
            >
              View all notifications
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;