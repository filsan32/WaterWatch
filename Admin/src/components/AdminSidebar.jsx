import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../../frontend/src/context/AuthContext";

const AdminSidebar = () => {
  const location = useLocation();
  const { user } = useAuth();

  const sidebarLinks = [
    { label: "Dashboard", path: "/admin/dashboard" },
    { label: "Water Points", path: "/admin/water-points" },
    { label: "Reports", path: "/admin/reports" },
    { label: "Billing", path: "/admin/billing" },
    { label: "Users", path: "/admin/users" },
    { label: "Analytics", path: "/admin/analytics" },
  ];

  return (
    <div className="fixed left-0 top-0 h-screen w-63  bg-gray-800 text-white flex flex-col">
      
      {/* Admin Profile */}
      <div className="p-6 border-b border-blue-700">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-blue-700 rounded-full flex items-center justify-center text-lg font-bold">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="font-semibold">{user?.name}</h3>
            <p className="text-xs text-white">System Administrator</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {sidebarLinks.map((link, index) => (
          <Link
            key={index}
            to={link.path}
            className={`block px-4 py-2 rounded-lg transition
              ${
                location.pathname === link.path
                  ? "bg-blue-600 font-semibold"
                  : "hover:bg-blue-800"
              }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-blue-700 text-xs text-white text-center">
        © {new Date().getFullYear()} Garissa Water Authority
      </div>
    </div>
  );
};

export default AdminSidebar;
