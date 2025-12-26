import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const AdminNavbar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-blue-700 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/admin/dashboard" className="text-2xl font-bold">Admin Panel</Link>
        <div className="flex items-center space-x-4">
          <Link to="/admin/dashboard" className="hover:text-gray-200">Dashboard</Link>
          <Link to="/admin/manage-users" className="hover:text-gray-200">Users</Link>
          <Link to="/admin/manage-projects" className="hover:text-gray-200">Projects</Link>
          <button 
            onClick={handleLogout} 
            className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default AdminNavbar;  // ✅ must be default export
