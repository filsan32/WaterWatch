import React from "react";
import { Link } from "react-router-dom";

const UserSidebar = () => {
  return (
    <aside className="w-64 bg-white shadow-lg rounded-r-2xl p-6 min-h-screen sticky top-0">
      <h2 className="text-xl font-bold mb-6">Quick Access</h2>
      <ul className="space-y-3">
        <li>
          <Link to="/dashboard" className="block px-4 py-2 rounded hover:bg-blue-100 transition">
            Dashboard Home
          </Link>
        </li>
        {/* <li>
          <Link to="/dashboard/pay-bills" className="block px-4 py-2 rounded hover:bg-blue-100 transition">
            Pay Bills
          </Link>
        </li>
        <li>
          <Link to="/dashboard/support" className="block px-4 py-2 rounded hover:bg-blue-100 transition">
            Request Support
          </Link>
        </li>
        <li>
          <Link to="/dashboard/projects" className="block px-4 py-2 rounded hover:bg-blue-100 transition">
            My Projects
          </Link>
        </li>
        <li>
          <Link to="/dashboard/profile" className="block px-4 py-2 rounded hover:bg-blue-100 transition">
            Profile
          </Link>
        </li> */}
      </ul>
    </aside>
  );
};

export default UserSidebar;
