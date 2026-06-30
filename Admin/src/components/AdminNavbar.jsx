import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../frontend/src/context/AuthContext';
import {
  Droplets,
  UserCog,
  Settings,
  Eye,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import NotificationBell from '../components/NotificationBell';

const AdminNavbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <nav className="bg-gray-900 text-white shadow sticky top-0 z-50 h-16 ">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">

        {/* Logo */}
        <Link to="/admin/dashboard" className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-500 rounded-lg flex items-center justify-center">
            <Droplets size={20} />
          </div>
          <span className="font-semibold text-base">Admin Panel</span>
        </Link>

        {/* Right Side */}
        <div className="flex items-center gap-5">

          {/* Notifications */}
          <NotificationBell variant="admin" />

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-3 hover:bg-gray-800 px-3 py-2 rounded-lg"
            >
              <div className="w-9 h-9 bg-blue-500 rounded-full flex items-center justify-center">
                <UserCog size={18} />
              </div>
              <span className="hidden md:block text-sm font-medium">
                {user?.name}
              </span>
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-3 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-xl">
                <Link
                  to="/admin/profile"
                  className="flex items-center gap-3 px-4 py-3 hover:bg-gray-700 text-sm"
                  onClick={() => setIsProfileOpen(false)}
                >
                  <UserCog size={16} />
                  Profile
                </Link>

                <Link
                  to="/admin/settings"
                  className="flex items-center gap-3 px-4 py-3 hover:bg-gray-700 text-sm"
                  onClick={() => setIsProfileOpen(false)}
                >
                  <Settings size={16} />
                  Settings
                </Link>

                <Link
                  to="/dashboard"
                  className="flex items-center gap-3 px-4 py-3 hover:bg-gray-700 text-sm"
                  onClick={() => setIsProfileOpen(false)}
                >
                  <Eye size={16} />
                  User View
                </Link>

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-red-900 text-red-400"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default AdminNavbar;
