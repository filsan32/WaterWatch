import React from "react";

const data = [
  { label: "No Water", value: 40 },
  { label: "Dirty Water", value: 25 },
  { label: "Low Pressure", value: 20 },
  { label: "Broken Pipes", value: 15 },
];

const ReportsChart = () => {
  return (
    <div className="bg-white rounded-xl shadow border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Water Issues Breakdown
      </h2>

      <div className="space-y-3">
        {data.map((item, index) => (
          <div key={index}>
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>{item.label}</span>
              <span>{item.value}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full"
                style={{ width: `${item.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReportsChart;
