import React from "react";
import { useAuth } from "../../context/AuthContext";

const AdminDashboard = () => {
  const { user } = useAuth();

  const users = [
    { name: "John Doe", email: "john@example.com", role: "user" },
    { name: "Jane Admin", email: "jane@admin.com", role: "admin" },
    { name: "Ali Mohamed", email: "ali@example.com", role: "user" },
  ];

  const projects = [
    { name: "Water Borehole Project", status: "Ongoing" },
    { name: "Pipeline Expansion", status: "Completed" },
    { name: "Community Training", status: "Planned" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-2 text-gray-800">Admin Dashboard</h1>
        <p className="text-gray-600 mb-8">
          Manage users, projects, and monitor water management in Garissa.
        </p>

        {/* Quick Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gradient-to-r from-red-400 to-red-600 text-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition">
            <h2 className="text-xl font-semibold mb-3">Manage Users</h2>
            <p className="mb-4">Add, edit, or remove system users.</p>
            <button className="bg-white text-red-600 px-5 py-2 rounded-full font-medium hover:bg-gray-200 transition">Manage</button>
          </div>
          <div className="bg-gradient-to-r from-blue-400 to-blue-600 text-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition">
            <h2 className="text-xl font-semibold mb-3">Manage Projects</h2>
            <p className="mb-4">Track and update water projects.</p>
            <button className="bg-white text-blue-600 px-5 py-2 rounded-full font-medium hover:bg-gray-200 transition">Manage</button>
          </div>
          <div className="bg-gradient-to-r from-green-400 to-green-600 text-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition">
            <h2 className="text-xl font-semibold mb-3">Reports</h2>
            <p className="mb-4">Generate usage and payment reports.</p>
            <button className="bg-white text-green-600 px-5 py-2 rounded-full font-medium hover:bg-gray-200 transition">Generate</button>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <h2 className="text-2xl font-bold mb-6">User Management</h2>
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase">Role</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {users.map((u, i) => (
                <tr key={i} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">{u.name}</td>
                  <td className="px-6 py-4">{u.email}</td>
                  <td className="px-6 py-4 font-semibold">
                    <span className={`px-3 py-1 rounded-full text-white ${u.role === "admin" ? "bg-blue-600" : "bg-gray-400"}`}>
                      {u.role}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Projects Table */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h2 className="text-2xl font-bold mb-6">Project Management</h2>
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase">Project Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {projects.map((p, i) => (
                <tr key={i} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">{p.name}</td>
                  <td className="px-6 py-4 font-semibold">
                    <span className={`px-3 py-1 rounded-full text-white ${p.status === "Ongoing" ? "bg-yellow-500" : p.status === "Completed" ? "bg-green-500" : "bg-gray-400"}`}>
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;









