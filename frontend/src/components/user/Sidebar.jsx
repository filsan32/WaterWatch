// src/components/Sidebar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: 'fas fa-home' },
    { name: 'Report Issue', href: '/dashboard/report-issue', icon: 'fas fa-exclamation-triangle' },
    { name: 'Water Bills', href: '/dashboard/bills', icon: 'fas fa-file-invoice-dollar' },
    { name: 'Water Tracker', href: '/dashboard/water-tracker', icon: 'fas fa-chart-bar' },
    { name: 'Notifications', href: '/dashboard/notifications', icon: 'fas fa-bell' },
    {name : 'IssueDetails', href: '/dashboard/issue-details', icon: 'fas fa-info-circle'},
    // { name: 'Community Forum', href: '/dashboard/community', icon: 'fas fa-users' },
    { name: 'History1', href: '/dashboard/history1', icon: 'fas fa-history' },
    // { name: 'Profile', href: '/dashboard/my-profile', icon: 'fas fa-user' },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-blue-800 transform transition duration-300 ease-in-out
          lg:translate-x-0 lg:static lg:inset-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex items-center justify-between h-16 px-4 bg-blue-800">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center">
              <i className="fas fa-tint text-white"></i>
            </div>
            <span className="ml-3 text-white font-bold text-lg">GWMS</span>
          </div>
          <button
            className="text-white lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <i className="fas fa-times w-6 h-6"></i>
          </button>
        </div>

        <nav className="mt-8 px-4 space-y-2">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className={`
                flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors
                ${location.pathname === item.href
                  ? 'bg-blue-600 text-white'
                  : 'text-white hover:bg-blue-600 hover:text-white'
                }
              `}
            >
              <i className={`${item.icon} w-5 h-5 mr-3`} />
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Quick Actions */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-blue-600">
          <button className="w-full bg-blue-700 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            <i className="fas fa-comment mr-2"></i>
            Chat with Admin
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
