import React from "react";
import AdminNavbar from "../components/admin/AdminNavbar";
import AdminSidebar from "../components/admin/AdminSidebar";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="flex-1 flex flex-col">
        <AdminNavbar />
        <div className="p-6 flex-1 bg-gray-100">
          <Outlet /> {/* Nested admin pages render here */}
        </div>
      </div>
    </div>
  );
};

export default AdminLayout; // ✅ default export
