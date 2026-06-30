// src/pages/user/Notifications.jsx
import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const Notifications = () => {
  const [activeTab, setActiveTab] = useState('all');
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Get user token from localStorage
  const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  };

  // Inside Notifications.jsx

const { data: notificationsData = [], isLoading, refetch } = useQuery({
  queryKey: ['notifications'],
  queryFn: async () => {
    try {
      const res = await fetch('http://localhost:5000/api/notifications/user', {
        headers: getAuthHeaders()
      });
      
      if (res.status === 401) {
        // ... auth logic ...
        return [];
      }
      
      const responseData = await res.json();
      
      // FIX: Check if data is in .data, .notifications, or is the array itself
      const actualData = responseData.data || responseData.notifications || responseData;
      
      return Array.isArray(actualData) ? actualData : [];
    } catch (error) {
      console.error('Error fetching notifications:', error);
      return [];
    }
  }
});

  // Mark notification as read mutation
  const markAsReadMutation = useMutation({
    mutationFn: async (id) => {
      const res = await fetch(`http://localhost:5000/api/notifications/user/${id}/read`, {
        method: 'PUT',
        headers: getAuthHeaders()
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['notifications']);
    },
    onError: () => toast.error('Failed to mark as read')
  });

  // Mark all as read mutation
  const markAllAsReadMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch('http://localhost:5000/api/notifications/user/read-all', {
        method: 'PUT',
        headers: getAuthHeaders()
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['notifications']);
      toast.success('All notifications marked as read');
    },
    onError: () => toast.error('Failed to mark all as read')
  });

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'issue-update': return 'fas fa-tools text-blue-500';
      case 'payment-reminder': return 'fas fa-money-bill-wave text-green-500';
      case 'water-quality': return 'fas fa-vial text-red-500';
      case 'payment-confirmed': return 'fas fa-check-circle text-green-500';
      case 'bill-generated': return 'fas fa-file-invoice text-purple-500';
      // case 'refill-update': return 'fas fa-tint text-blue-500';
      case 'system-maintenance': return 'fas fa-cogs text-gray-500';
      default: return 'fas fa-info-circle text-gray-500';
case 'water-distribution': 
  return 'fas fa-truck text-blue-500';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'border-l-red-500';
      case 'medium': return 'border-l-yellow-500';
      case 'low': return 'border-l-green-500';
      default: return 'border-l-gray-500';
    }
  };

  // Filter notifications based on active tab
  const filteredNotifications = activeTab === 'all' 
    ? notificationsData 
    : notificationsData.filter(notification => notification.type === activeTab);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading notifications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Notifications</h1>
              <p className="text-gray-600">Stay updated with water service alerts</p>
            </div>
            <button 
              onClick={() => markAllAsReadMutation.mutate()}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              <i className="fas fa-check-double mr-2"></i>
              Mark All as Read
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex space-x-4 overflow-x-auto">
            {[
              { id: 'all', name: 'All', count: notificationsData.length },
              { id: 'issue-update', name: 'Issues', count: notificationsData.filter(n => n.type === 'issue-update').length },
              { id: 'payment-reminder', name: 'Payments', count: notificationsData.filter(n => n.type === 'payment-reminder' || n.type === 'payment-confirmed' || n.type === 'bill-generated').length },
              { id: 'water-quality', name: 'Water Quality', count: notificationsData.filter(n => n.type === 'water-quality').length },
              { id: 'water-distribution', name: 'Distribution', count: notificationsData.filter(n => n.type === 'water-distribution').length },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-100 text-blue-700 border border-blue-300'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <span>{tab.name}</span>
                <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Notifications List */}
        <div className="divide-y divide-gray-200">
          {filteredNotifications.map(notification => (
            <div
              key={notification._id}
              className={`p-6 border-l-4 ${getPriorityColor(notification.priority)} ${
                !notification.isRead ? 'bg-blue-50' : 'hover:bg-gray-50'
              } transition-colors cursor-pointer`}
              onClick={() => {
                if (!notification.isRead) {
                  markAsReadMutation.mutate(notification._id);
                }
              }}
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <i className={`${getNotificationIcon(notification.type)} text-xl mt-1`}></i>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {notification.title}
                    </h3>
                    {!notification.isRead && (
                      <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">
                        New
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600 mt-1">{notification.message}</p>
                  
              {/* // src/pages/user/Notifications.jsx - Update the issue details button to work properly */}

{notification.type === 'issue-update' && notification.data?.issueId && (
  <button 
    onClick={(e) => {
      e.stopPropagation();
      navigate(`/dashboard/issues/${notification.data.issueId}`);
    }}
    className="text-blue-600 hover:text-blue-800 text-sm mt-2 font-medium inline-flex items-center"
  >
    View Issue Details
    <i className="fas fa-arrow-right ml-1 text-xs"></i>
  </button>
)}
                  <p className="text-sm text-gray-500 mt-2">
                    {new Date(notification.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="flex space-x-2">
                  {!notification.isRead && (
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        markAsReadMutation.mutate(notification._id);
                      }}
                      className="text-blue-600 hover:text-blue-800 text-sm"
                    >
                      Mark Read
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredNotifications.length === 0 && (
          <div className="text-center py-12">
            <i className="fas fa-bell-slash text-4xl text-gray-300 mb-4"></i>
            <h3 className="text-lg font-medium text-gray-900">No notifications</h3>
            <p className="text-gray-500 mt-1">You're all caught up!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;