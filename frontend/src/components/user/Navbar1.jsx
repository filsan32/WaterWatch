import React, { useState, useRef, useEffect } from 'react';
import { useAuthStore } from '../../store/authStore';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';

const Navbar1 = ({ setSidebarOpen }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [userData, setUserData] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const profileRef = useRef(null);
  const notificationRef = useRef(null);
  
  // Get user and logout from Zustand
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  // Fixed: Load user data and listen for updates
useEffect(() => {
  const loadUserData = () => {
    const storedUser = localStorage.getItem("user");
    const storedImage = localStorage.getItem("profileImage");

    let finalUser = null;

    // ✅ 1. PRIORITY → Zustand
    if (user && Object.keys(user).length > 0) {
      finalUser = user;
    }
    // ✅ 2. FALLBACK → localStorage
    else if (storedUser && storedUser !== "undefined") {
      try {
        finalUser = JSON.parse(storedUser);
      } catch (err) {
        console.error("Failed to parse user", err);
        finalUser = null;
      }
    }

    // ✅ 3. FINAL SET with admin check
    if (finalUser) {
      // Check if admin - don't show profile info for admins in user navbar
      if (finalUser.role === "admin" || finalUser.role === "super_admin") {
        setUserData(finalUser);
        setProfileImage(finalUser.profileImage || null);
        return;
      }
      setUserData(finalUser);
      setProfileImage(finalUser.profileImage || storedImage || null);
    } else {
      setUserData(null);
      setProfileImage(null);
    }
  };

  loadUserData();

    // Listen for profile updates from Profile component
    const handleProfileUpdate = (event) => {
      console.log('Profile update detected', event?.detail);
      loadUserData();
    };

    // Listen for storage changes (when localStorage is updated from another tab)
    const handleStorageChange = () => {
      loadUserData();
    };

    window.addEventListener('userProfileUpdated', handleProfileUpdate);
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('userProfileUpdated', handleProfileUpdate);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [user]); // Re-run when Zustand user changes

  const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  };

  const { data: notificationsData = [], refetch: refetchNotifications } = useQuery({
    queryKey: ['navbar-notifications'],
    queryFn: async () => {
      try {
        const res = await fetch('http://localhost:5000/api/notifications/user', {
          headers: getAuthHeaders()
        });
        if (res.status === 401) return [];
        const data = await res.json();
        return data.data || [];
      } catch (error) {
        console.error('Error fetching notifications:', error);
        return [];
      }
    },
    // Use userData role for logic to ensure it works even during initial load
    enabled: !!userData && userData.role !== 'admin' && userData.role !== 'super_admin',
    refetchInterval: 30000 
  });

  const unreadCount = notificationsData?.filter(n => !n.isRead).length || 0;
  const recentNotifications = notificationsData?.slice(0, 5) || [];

  useEffect(() => {
    const handleNewNotification = () => refetchNotifications();
    window.addEventListener("newNotification", handleNewNotification);
    return () => window.removeEventListener("newNotification", handleNewNotification);
  }, [refetchNotifications]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setIsProfileOpen(false);
      if (notificationRef.current && !notificationRef.current.contains(e.target)) setShowNotifications(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("profileImage");
    setUserData(null);
    setProfileImage(null);
    navigate('/login');
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'issue-update': return 'fas fa-tools text-blue-500';
      case 'payment-reminder': return 'fas fa-money-bill-wave text-green-500';
      case 'water-quality': return 'fas fa-vial text-red-500';
      case 'payment-confirmed': return 'fas fa-check-circle text-green-500';
      case 'bill-generated': return 'fas fa-file-invoice text-purple-500';
      default: return 'fas fa-info-circle text-gray-500';
    }
  };

  const getInitials = () => {
    if (userData?.firstName && userData?.lastName) return `${userData.firstName[0]}${userData.lastName[0]}`.toUpperCase();
    if (userData?.name) return userData.name.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase();
    if (userData?.email) return userData.email[0].toUpperCase();
    return 'U';
  };
  
  const getFullName = () => {
    if (userData?.firstName && userData?.lastName) return `${userData.firstName} ${userData.lastName}`;
    if (userData?.name) return userData.name;
    if (userData?.email) return userData.email.split('@')[0];
    return 'User';
  };
  
  const getRandomColor = () => {
    const colors = ['bg-blue-500','bg-green-500','bg-purple-500','bg-pink-500','bg-indigo-500','bg-teal-500','bg-orange-500','bg-red-500','bg-cyan-500'];
    const seed = userData?.email || userData?.name || 'User';
    let hash = 0;
    for (let i=0; i<seed.length; i++) hash = seed.charCodeAt(i) + ((hash<<5)-hash);
    return colors[Math.abs(hash)%colors.length];
  };

  return (
    <header className="bg-gradient-to-br from-blue-700 via-white to-blue-700 shadow-sm border-b border-gray-200">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center">
          <button type="button" className="text-gray-500 hover:text-gray-600 lg:hidden" onClick={() => setSidebarOpen(true)}>
            <i className="fas fa-bars w-6 h-6"></i>
          </button>
          <div className="ml-4 lg:ml-0">
            <h1 className="text-xl font-semibold text-gray-800">Garissa Water</h1>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <div className="relative" ref={notificationRef}>
            <button className="relative p-2 text-gray-500 hover:text-gray-600" onClick={() => setShowNotifications(!showNotifications)}>
              <i className="fas fa-bell w-5 h-5"></i>
              {unreadCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border z-50">
                <div className="p-4 border-b flex justify-between items-center">
                  <h3 className="font-semibold text-gray-800">Notifications</h3>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {recentNotifications.length === 0 ? (
                    <div className="p-8 text-center text-gray-500 text-sm">No notifications</div>
                  ) : (
                    recentNotifications.map((n) => (
                      <div key={n._id} className={`px-4 py-3 hover:bg-gray-50 border-b ${!n.isRead ? 'bg-blue-50' : ''}`}>
                        <div className="flex items-start space-x-3">
                          <i className={getNotificationIcon(n.type)}></i>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-800">{n.title}</p>
                            <p className="text-xs text-gray-600 truncate">{n.message}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className="relative" ref={profileRef}>
            <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100">
              <div className="w-10 h-10 rounded-full flex items-center justify-center shadow-sm overflow-hidden border border-gray-200">
                {profileImage ? (
                  <img 
                    src={profileImage} 
                    alt="profile" 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      console.error('Image failed to load:', profileImage);
                      e.target.onerror = null;
                      setProfileImage(null);
                    }}
                  />
                ) : (
                  <div className={`w-full h-full ${getRandomColor()} flex items-center justify-center text-white font-bold`}>
                    {getInitials()}
                  </div>
                )}
              </div>
              <div className="hidden sm:block text-left">
                <span className="text-sm font-medium text-gray-700 block">{getFullName()}</span>
                <span className="text-xs text-gray-500 capitalize">{userData?.role || 'User'}</span>
              </div>
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                <div className="px-4 py-3 border-b border-gray-100">
                   <p className="text-sm font-semibold text-gray-900 truncate">{getFullName()}</p>
                   <p className="text-xs text-gray-500 truncate">{userData?.email || 'No email'}</p>
                </div>
                <button onClick={() => {navigate("/dashboard/my-profile"); setIsProfileOpen(false)}} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">My Profile</button>
                <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50">Logout</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar1;


// // src/components/Navbar1.jsx
// import React, { useState, useRef, useEffect } from 'react';
// import { useAuthStore } from '../../store/authStore';
// import { useNavigate } from 'react-router-dom';

// const Navbar1 = ({ setSidebarOpen }) => {
//   const [isProfileOpen, setIsProfileOpen] = useState(false);
//   const [profileImage, setProfileImage] = useState(null);
//   const [userData, setUserData] = useState(null);
//   const profileRef = useRef(null);
//   const { user, logout } = useAuthStore();
//   const navigate = useNavigate();

//   // Load user data and profile image
//   useEffect(() => {
//     const loadUserData = () => {
//       if (user) {
//         setUserData(user);
        
//         // Load profile image
//         if (user.profileImage) {
//           if (user.profileImage.startsWith("/")) {
//             setProfileImage(`http://localhost:5000${user.profileImage}`);
//           } else {
//             setProfileImage(user.profileImage);
//           }
//         } else {
//           const savedImage = localStorage.getItem("profileImage");
//           if (savedImage) setProfileImage(savedImage);
//         }
//       } else {
//         // Try to get from localStorage
//         const userStr = localStorage.getItem('user');
//         const savedImage = localStorage.getItem('profileImage');
        
//         if (userStr) {
//           try {
//             const parsedUser = JSON.parse(userStr);
//             setUserData(parsedUser);
//             if (savedImage) setProfileImage(savedImage);
//           } catch (error) {
//             console.error('Error parsing user data:', error);
//           }
//         }
//       }
//     };

//     loadUserData();

//     // Listen for profile updates
//     const handleProfileUpdate = () => {
//       loadUserData();
//     };

//     window.addEventListener('userProfileUpdated', handleProfileUpdate);
//     window.addEventListener('storage', handleProfileUpdate);

//     return () => {
//       window.removeEventListener('userProfileUpdated', handleProfileUpdate);
//       window.removeEventListener('storage', handleProfileUpdate);
//     };
//   }, [user]);

//   // Close profile popup when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (profileRef.current && !profileRef.current.contains(event.target)) {
//         setIsProfileOpen(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   const handleLogout = () => {
//     logout();
//     navigate('/login');
//   };

//   const getInitials = () => {
//     if (userData?.firstName && userData?.lastName) {
//       return `${userData.firstName.charAt(0)}${userData.lastName.charAt(0)}`.toUpperCase();
//     } else if (userData?.name) {
//       return userData.name
//         .split(' ')
//         .map(word => word[0])
//         .join('')
//         .toUpperCase()
//         .slice(0, 2);
//     }
//     return 'U';
//   };

//   const getFullName = () => {
//     if (userData?.firstName && userData?.lastName) {
//       return `${userData.firstName} ${userData.lastName}`;
//     } else if (userData?.name) {
//       return userData.name;
//     }
//     return 'User';
//   };

//   const getRandomColor = () => {
//     const colors = [
//       'bg-blue-500', 'bg-green-500', 'bg-purple-500', 
//       'bg-pink-500', 'bg-indigo-500', 'bg-teal-500',
//       'bg-orange-500', 'bg-red-500', 'bg-cyan-500'
//     ];
    
//     const seed = userData?.email || userData?.name || 'User';
//     let hash = 0;
//     for (let i = 0; i < seed.length; i++) {
//       hash = seed.charCodeAt(i) + ((hash << 5) - hash);
//     }
//     return colors[Math.abs(hash) % colors.length];
//   };

//   return (
  //<header className="bg-gradient-to-br from-blue-700 via-white to-blue-700 shadow-sm border-b border-gray-200">
//       <div className="flex items-center justify-between px-4 py-3">
//         <div className="flex items-center">
//           <button
//             type="button"
//             className="text-gray-500 hover:text-gray-600 lg:hidden"
//             onClick={() => setSidebarOpen(true)}
//           >
//             <span className="sr-only">Open sidebar</span>
//             <i className="fas fa-bars w-6 h-6"></i>
//           </button>
//           <div className="ml-4 lg:ml-0">
//             <h1 className="text-xl font-semibold text-gray-800">
//               Garissa Water Management System
//             </h1>
//           </div>
//         </div>

//         <div className="flex items-center space-x-4">
//           {/* Notifications Button */}
//           <button 
//             className="relative p-2 text-gray-500 hover:text-gray-600"
//             onClick={() => navigate('/dashboard/notifications')}
//           >
//             <i className="fas fa-bell w-5 h-5"></i>
//             <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
//           </button>
          
//           {/* Profile Section */}
//           <div className="relative" ref={profileRef}>
//             <button
//               onClick={() => setIsProfileOpen(!isProfileOpen)}
//               className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 transition-colors"
//             >
//               <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm overflow-hidden border-2 border-white`}>
//                 {profileImage ? (
//                   <img
//                     src={profileImage}
//                     alt={getFullName()}
//                     className="w-full h-full object-cover"
//                     onError={(e) => {
//                       e.target.style.display = 'none';
//                       e.target.parentElement.classList.add(getRandomColor());
//                     }}
//                   />
//                 ) : (
//                   <div className={`w-full h-full ${getRandomColor()} flex items-center justify-center`}>
//                     <span className="text-white font-semibold text-sm">
//                       {getInitials()}
//                     </span>
//                   </div>
//                 )}
//               </div>
//               <div className="hidden sm:block text-left">
//                 <span className="text-sm font-medium text-gray-700 block">
//                   {getFullName()}
//                 </span>
//                 <span className="text-xs text-gray-500 capitalize">
//                   {userData?.role || 'User'}
//                 </span>
//               </div>
//               <i className={`fas fa-chevron-down text-gray-400 text-xs transition-transform ${isProfileOpen ? 'rotate-180' : ''}`}></i>
//             </button>

//             {/* Profile Popup */}
//             {isProfileOpen && (
//               <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
//                 {/* Profile Header */}
//                 <div className="px-4 py-3 border-b border-gray-100">
//                   <div className="flex items-center space-x-3">
//                     <div className="w-12 h-12 rounded-full flex items-center justify-center shadow-sm overflow-hidden border-2 border-white">
//                       {profileImage ? (
//                         <img
//                           src={profileImage}
//                           alt={getFullName()}
//                           className="w-full h-full object-cover"
//                           onError={(e) => {
//                             e.target.style.display = 'none';
//                             e.target.parentElement.classList.add(getRandomColor());
//                           }}
//                         />
//                       ) : (
//                         <div className={`w-full h-full ${getRandomColor()} flex items-center justify-center`}>
//                           <span className="text-white font-semibold text-base">
//                             {getInitials()}
//                           </span>
//                         </div>
//                       )}
//                     </div>
//                     <div className="flex-1 min-w-0">
//                       <p className="text-sm font-semibold text-gray-900 truncate">
//                         {getFullName()}
//                       </p>
//                       <p className="text-xs text-gray-500 truncate">
//                         {userData?.email || 'user@example.com'}
//                       </p>
//                       <p className="text-xs text-blue-600 font-medium capitalize">
//                         {userData?.role || 'User'} Account
//                       </p>
//                       {userData?.accountNumber && (
//                         <p className="text-xs text-gray-500 mt-1">
//                           Account: {userData.accountNumber}
//                         </p>
//                       )}
//                       {userData?.phone && (
//                         <p className="text-xs text-gray-500">
//                           Phone: {userData.phone}
//                         </p>
//                       )}
//                     </div>
//                   </div>
//                 </div>

//                 {/* Menu Items */}
//                 <div className="py-2">
//                   <button
//                     onClick={() => {
//                       navigate("/dashboard/my-profile");
//                       setIsProfileOpen(false);
//                     }}
//                     className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
//                   >
//                     <i className="fas fa-user-circle w-4 h-4 mr-3 text-gray-400"></i>
//                     My Profile
//                   </button>
                  
//                   <button
//                     onClick={() => {
//                       navigate('/dashboard/bills');
//                       setIsProfileOpen(false);
//                     }}
//                     className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
//                   >
//                     <i className="fas fa-file-invoice-dollar w-4 h-4 mr-3 text-gray-400"></i>
//                     Billing
//                   </button>

//                   <button
//                     onClick={() => {
//                       navigate('/dashboard/report-issue');
//                       setIsProfileOpen(false);
//                     }}
//                     className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
//                   >
//                     <i className="fas fa-exclamation-circle w-4 h-4 mr-3 text-gray-400"></i>
//                     Report Issue
//                   </button>

//                   <div className="border-t border-gray-100 my-1"></div>

//                   <button
//                     onClick={() => {
//                       navigate('/dashboard/settings');
//                       setIsProfileOpen(false);
//                     }}
//                     className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
//                   >
//                     <i className="fas fa-cog w-4 h-4 mr-3 text-gray-400"></i>
//                     Settings
//                   </button>

//                   <button
//                     onClick={() => {
//                       navigate('/dashboard/help');
//                       setIsProfileOpen(false);
//                     }}
//                     className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
//                   >
//                     <i className="fas fa-question-circle w-4 h-4 mr-3 text-gray-400"></i>
//                     Help & Support
//                   </button>
//                 </div>

//                 {/* Footer with Logout */}
//                 <div className="border-t border-gray-100 pt-2">
//                   <button
//                     onClick={handleLogout}
//                     className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
//                   >
//                     <i className="fas fa-sign-out-alt w-4 h-4 mr-3"></i>
//                     Sign Out
//                   </button>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Navbar1;