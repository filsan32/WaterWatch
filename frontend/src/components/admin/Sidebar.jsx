// src/components/admin/Sidebar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const location = useLocation();

  const adminNavigation = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: 'fas fa-chart-pie' },
    { name: 'Issues Management', href: '/admin/issues', icon: 'fas fa-exclamation-triangle' },
    { name: 'User Management', href: '/admin/users', icon: 'fas fa-users-cog' },
    // { name: 'Water Stations', href: '/admin/stations', icon: 'fas fa-water' },
    { name: 'Payments', href: '/admin/payments', icon: 'fas fa-money-bill-wave' },
    { name: 'Notifications', href: '/admin/notifications', icon: 'fas fa-bell' },
    { name: 'Distribution Planner', href: '/admin/distribution', icon: 'fas fa-calendar-alt' },
    { name: 'Analytics', href: '/admin/analytics', icon: 'fas fa-chart-line' },
    { name: 'Contact Messages', href: '/admin/contact-messages', icon: 'fas fa-envelope' },
    { name: 'Donations', href: '/admin/donations', icon: 'fas fa-gift' },
    { name: 'Volunteer Submissions', href: '/admin/volunteer-submissions', icon: 'fas fa-hands-helping' },
    { name: 'Settings', href: '/admin/settings', icon: 'fas fa-cogs' },
  ];

  return (
    <>
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <div className={`
  fixed inset-y-0 left-0 z-50 w-64 bg-gray-800 transform transition duration-300 ease-in-out
  lg:translate-x-0 lg:relative lg:inset-0
  ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
`}>
        <div className="flex items-center justify-between h-16 px-4 bg-gray-900">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <i className="fas fa-tint text-white"></i>
            </div>
            <span className="ml-3 text-white font-bold text-lg">GWMS Admin</span>
          </div>
          <button
            className="text-white lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <i className="fas fa-times w-6 h-6"></i>
          </button>
        </div>

        <nav className="mt-8 px-4 space-y-2 w-full">
          {adminNavigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className={`
                flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors
                ${location.pathname === item.href
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }
              `}
            >
              <i className={`${item.icon} w-5 h-5 mr-3`}></i>
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Quick Stats */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-700">
          <div className="text-center text-gray-400 text-sm">
            <p>System Status</p>
            <div className="flex items-center justify-center mt-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
              <span className="text-white">All Systems Operational</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;