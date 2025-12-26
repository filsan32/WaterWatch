import React from "react";
import { useAuth } from "../../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();

  const waterUsage = [
    { month: "January", usage: 120, status: "Paid" },
    { month: "February", usage: 95, status: "Unpaid" },
    { month: "March", usage: 110, status: "Paid" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-2">
          Welcome, {user?.name}
        </h1>
        <p className="text-gray-600 mb-8">
          Monitor your water usage, pay bills, and access support in Garissa.
        </p>

        {/* Quick Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition duration-300">
            <h2 className="text-xl font-semibold mb-3 text-blue-700">Pay Bills</h2>
            <p className="text-gray-500 mb-4">View and pay your water bills securely.</p>
            <button className="bg-blue-700 text-white px-5 py-2 rounded-full font-medium hover:bg-blue-800 transition">
              Pay Now
            </button>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition duration-300">
            <h2 className="text-xl font-semibold mb-3 text-green-700">Request Support</h2>
            <p className="text-gray-500 mb-4">Submit queries or report issues.</p>
            <button className="bg-green-700 text-white px-5 py-2 rounded-full font-medium hover:bg-green-800 transition">
              Request Help
            </button>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition duration-300">
            <h2 className="text-xl font-semibold mb-3 text-yellow-600">View Projects</h2>
            <p className="text-gray-500 mb-4">See ongoing water projects in Garissa.</p>
            <button className="bg-yellow-600 text-white px-5 py-2 rounded-full font-medium hover:bg-yellow-700 transition">
              Explore
            </button>
          </div>
        </div>

        {/* Water Usage Table */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Water Usage History</h2>
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gradient-to-r from-blue-100 to-blue-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase">Month</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase">Usage (m³)</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {waterUsage.map((data, index) => (
                <tr key={index} className="hover:bg-blue-50 transition">
                  <td className="px-6 py-4">{data.month}</td>
                  <td className="px-6 py-4">{data.usage}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full font-semibold text-sm ${data.status === "Paid" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                      {data.status}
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

export default Dashboard;
