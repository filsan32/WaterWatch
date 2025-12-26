import React from "react";
import { Link } from "react-router-dom";

const AdminSidebar = () => {
  return (
    <aside className="w-64 bg-gray-800 text-white min-h-screen p-6">
      <h2 className="text-2xl font-bold mb-6">Admin Menu</h2>
      <nav className="flex flex-col space-y-3">
        <Link to="/admin/dashboard" className="hover:text-gray-300">Dashboard</Link>
        <Link to="/admin/manage-users" className="hover:text-gray-300">Manage Users</Link>
        <Link to="/admin/manage-projects" className="hover:text-gray-300">Manage Projects</Link>
        <Link to="/admin/reports" className="hover:text-gray-300">Reports</Link>
      </nav>
    </aside>
  );
};

export default AdminSidebar; // ✅ make sure it's default
