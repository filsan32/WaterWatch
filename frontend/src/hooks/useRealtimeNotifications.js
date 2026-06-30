// src/hooks/useRealtimeNotifications.js
import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export const useRealtimeNotifications = (userRole) => {
  const queryClient = useQueryClient();

  useEffect(() => {
    // Poll for new notifications every 10 seconds
    const interval = setInterval(async () => {
      try {
        const token = userRole === 'admin' 
          ? localStorage.getItem('adminToken')
          : localStorage.getItem('token');
        
        if (!token) return;

        const endpoint = userRole === 'admin'
          ? 'http://localhost:5000/api/admin/issues?status=pending'
          : 'http://localhost:5000/api/notifications/user';

        const res = await fetch(endpoint, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (res.ok) {
          // Invalidate queries to trigger refetch
          if (userRole === 'admin') {
            queryClient.invalidateQueries(['admin-navbar-notifications']);
          } else {
            queryClient.invalidateQueries(['navbar-notifications']);
          }
        }
      } catch (error) {
        console.error('Error checking for new notifications:', error);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [userRole, queryClient]);
};