// src/components/admin/Navbar.jsx
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { useQuery } from '@tanstack/react-query';

const Navbar = ({ toggleSidebar }) => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const [avatar, setAvatar] = useState(null);
  const [userData, setUserData] = useState(null);  // ✅ ADD THIS - was missing
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  // Get auth headers for admin
  const getAuthHeaders = () => {
    // Try adminToken first, then fallback to token
    const token = localStorage.getItem('adminToken') || localStorage.getItem('token');
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  };

  // Fetch notifications for admin (system notifications, issue reports, etc.)
  const { data: notifications = [], refetch: refetchNotifications } = useQuery({
    queryKey: ['admin-navbar-notifications'],
    queryFn: async () => {
      try {
        const res = await fetch('http://localhost:5000/api/admin/issues?limit=5', {
          headers: getAuthHeaders()
        });
        
        if (res.status === 401) {
          return [];
        }
        
        const data = await res.json();
        const issues = data.data || [];
        return issues.map(issue => ({
          id: issue._id,
          text: `New ${issue.issueType || 'issue'} reported by ${issue.user?.name || 'User'}`,
          time: new Date(issue.createdAt).toLocaleString(),
          read: false,
          type: 'issue'
        }));
      } catch (error) {
        console.error('Error fetching admin notifications:', error);
        return [];
      }
    },
    enabled: !!user && user.role === 'admin',
    refetchInterval: 30000
  });

  // Also fetch pending issues count for notification badge
  const { data: pendingIssues = [] } = useQuery({
    queryKey: ['admin-pending-issues-count'],
    queryFn: async () => {
      try {
        const res = await fetch('http://localhost:5000/api/admin/issues?status=pending', {
          headers: getAuthHeaders()
        });
        const data = await res.json();
        return data.data || [];
      } catch (error) {
        return [];
      }
    },
    enabled: !!user && user.role === 'admin',
    refetchInterval: 15000
  });

  const unreadCount = pendingIssues.length;

  // Load admin data from localStorage
  useEffect(() => {
    const loadAdminData = () => {
      // Read from admin-specific storage
      const adminUserStr = localStorage.getItem('adminUser');
      const adminImage = localStorage.getItem('adminProfileImage');
      
      if (adminUserStr) {
        try {
          const adminUser = JSON.parse(adminUserStr);
          setUserData(adminUser);
          setAvatar(adminImage || adminUser.profileImage);
        } catch (e) {
          console.error('Error parsing admin user:', e);
        }
      } else {
        // Fallback to regular user data if no admin data
        const regularUserStr = localStorage.getItem('user');
        if (regularUserStr) {
          try {
            const regularUser = JSON.parse(regularUserStr);
            if (regularUser.role === 'admin' || regularUser.role === 'super_admin') {
              setUserData(regularUser);
              const image = localStorage.getItem('profileImage');
              if (image) setAvatar(image);
            }
          } catch (e) {
            console.error('Error parsing regular user:', e);
          }
        }
      }
    };
    
    loadAdminData();

    // Listen for profile updates
    const handleProfileUpdate = () => {
      loadAdminData();
    };

    window.addEventListener('userProfileUpdated', handleProfileUpdate);
    window.addEventListener('storage', handleProfileUpdate);

    // Listen for new issue reports
    const interval = setInterval(() => {
      refetchNotifications();
    }, 30000);

    return () => {
      window.removeEventListener('userProfileUpdated', handleProfileUpdate);
      window.removeEventListener('storage', handleProfileUpdate);
      clearInterval(interval);
    };
  }, [refetchNotifications]);

  const handleLogout = () => {
    // Clear admin-specific items
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    localStorage.removeItem('adminRole');
    localStorage.removeItem('adminProfileImage');
    
    // Also clear general ones if needed
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('profileImage');
    
    // Call logout from store
    logout();
    
    navigate('/admin/login');
  };

  // Get display name from userData or user
  const getDisplayName = () => {
    if (userData?.name) return userData.name;
    if (userData?.fullName) return userData.fullName;
    if (user?.name) return user.name;
    if (user?.fullName) return user.fullName;
    return "Administrator";
  };

  const getDisplayEmail = () => {
    if (userData?.email) return userData.email;
    if (user?.email) return user.email;
    return "admin@gwms.com";
  };

  return (
    <nav className="bg-white shadow-md border-b border-gray-200">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          
          {/* Left section */}
          <div className="flex items-center">
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 lg:hidden"
            >
              <i className="fas fa-bars"></i>
            </button>
            
            {/* Logo/Brand */}
            <div className="hidden lg:block ml-4">
              <h1 className="text-xl font-bold text-blue-600">Admin Panel</h1>
            </div>
          </div>

          {/* Right section */}
          <div className="flex items-center space-x-4">

            {/* Notifications Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-full text-gray-500 hover:bg-gray-100 relative"
              >
                <i className="fas fa-bell"></i>

                {unreadCount > 0 && (
                  <span className="absolute top-0 right-0 h-4 w-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg border z-50">
                  <div className="py-2">
                    <div className="px-4 py-2 border-b">
                      <h3 className="text-sm font-semibold">Recent Issues</h3>
                      <p className="text-xs text-gray-500">Pending issues that need attention</p>
                    </div>

                    <div className="max-h-96 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="px-4 py-8 text-center">
                          <i className="fas fa-check-circle text-3xl text-green-300 mb-2"></i>
                          <p className="text-gray-500 text-sm">All caught up! No pending issues.</p>
                        </div>
                      ) : (
                        notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={`px-4 py-3 hover:bg-gray-50 cursor-pointer border-b ${
                              !notification.read ? "bg-blue-50" : ""
                            }`}
                            onClick={() => {
                              setShowNotifications(false);
                              navigate(`/admin/issues`);
                            }}
                          >
                            <p className="text-sm text-gray-800">{notification.text}</p>
                            <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                          </div>
                        ))
                      )}
                    </div>

                    <div className="border-t">
                      <Link
                        to="/admin/issues"
                        className="block text-center py-2 text-sm text-blue-600 hover:bg-gray-50"
                        onClick={() => setShowNotifications(false)}
                      >
                        View all issues
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center space-x-3 p-1 rounded-full hover:bg-gray-100"
              >
                {/* Avatar */}
                <div className="relative">
                  <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-blue-500">
                    {avatar ? (
                      <img
                        src={avatar}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-blue-600">
                        <i className="fas fa-user text-white"></i>
                      </div>
                    )}
                  </div>

                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                </div>

                <div className="hidden md:block text-left">
                  <p className="text-sm font-medium text-gray-700">
                    {getDisplayName()}
                  </p>
                  <p className="text-xs text-gray-500">Administrator</p>
                </div>

                <i
                  className={`fas fa-chevron-down text-gray-400 transition-transform ${
                    showProfileMenu ? "rotate-180" : ""
                  }`}
                ></i>
              </button>

              {/* Dropdown */}
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border z-50">

                  <div className="px-4 py-3 border-b">
                    <p className="text-sm text-gray-900">
                      {getDisplayName()}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {getDisplayEmail()}
                    </p>
                  </div>

                  <Link
                    to="/admin/profile"
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setShowProfileMenu(false)}
                  >
                    <i className="fas fa-user mr-3"></i>
                    My Profile
                  </Link>

                  <Link
                    to="/admin/settings"
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setShowProfileMenu(false)}
                  >
                    <i className="fas fa-cog mr-3"></i>
                    Settings
                  </Link>

                  <div className="border-t">
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                    >
                      <i className="fas fa-sign-out-alt mr-3"></i>
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;