import React from "react";
import UserNavbar from "../components/user/UserNavbar";
import UserSidebar from "../components/user/UserSidebar";
import { Outlet } from "react-router-dom";

const UserLayout = () => {
  return (
    <div className="flex min-h-screen">
      <UserSidebar />
      <div className="flex-1 flex flex-col">
        <UserNavbar />
        <div className="p-6 flex-1 bg-blue-50">
          <Outlet /> {/* This is where nested pages render */}
        </div>
      </div>
    </div>
  );
};

export default UserLayout; // ✅ default export
