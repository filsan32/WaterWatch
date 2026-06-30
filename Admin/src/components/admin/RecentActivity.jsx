import React from "react";
import { AlertTriangle, Droplets, User } from "lucide-react";

const activities = [
  {
    icon: <AlertTriangle className="text-red-500" />,
    text: "New report: No water at Garissa Central",
    time: "5 minutes ago",
  },
  {
    icon: <Droplets className="text-blue-500" />,
    text: "Water point restored: Balambala",
    time: "1 hour ago",
  },
  {
    icon: <User className="text-green-500" />,
    text: "New user registered",
    time: "Today",
  },
];

const RecentActivity = () => {
  return (
    <div className="bg-white rounded-xl shadow border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Recent Activity
      </h2>

      <div className="space-y-4">
        {activities.map((item, index) => (
          <div key={index} className="flex items-start gap-3">
            <div className="mt-1">{item.icon}</div>
            <div>
              <p className="text-sm text-gray-800">{item.text}</p>
              <span className="text-xs text-gray-500">{item.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;
