import React from "react";
import {
  Droplets,
  AlertTriangle,
  Users,
  FileText,
} from "lucide-react";

const stats = [
  {
    title: "Total Water Points",
    value: 128,
    icon: <Droplets className="w-6 h-6 text-blue-600" />,
    bg: "bg-blue-50",
  },
  {
    title: "Reported Issues",
    value: 34,
    icon: <AlertTriangle className="w-6 h-6 text-red-600" />,
    bg: "bg-red-50",
  },
  {
    title: "Registered Users",
    value: 2_450,
    icon: <Users className="w-6 h-6 text-green-600" />,
    bg: "bg-green-50",
  },
  {
    title: "Pending Reports",
    value: 12,
    icon: <FileText className="w-6 h-6 text-yellow-600" />,
    bg: "bg-yellow-50",
  },
];

const AdminStatsGrid = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className={`p-6 rounded-xl shadow-sm border border-gray-200 ${stat.bg}`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">{stat.title}</p>
              <h2 className="text-2xl font-bold text-gray-900 mt-1">
                {stat.value}
              </h2>
            </div>
            <div className="p-3 bg-white rounded-lg shadow">
              {stat.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminStatsGrid;
