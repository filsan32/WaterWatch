import React from "react";
import { MapPin } from "lucide-react";

const waterPoints = [
  { name: "Garissa Central Borehole", status: "Active" },
  { name: "Madogashe Water Point", status: "Low Pressure" },
  { name: "Balambala Station", status: "Offline" },
];

const WaterPointsMap = () => {
  return (
    <div className="bg-white rounded-xl shadow border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Water Points (Garissa County)
      </h2>

      <div className="space-y-3">
        {waterPoints.map((point, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-3 border rounded-lg"
          >
            <div className="flex items-center gap-3">
              <MapPin className="text-blue-600" size={20} />
              <span className="font-medium">{point.name}</span>
            </div>

            <span
              className={`text-sm font-semibold ${
                point.status === "Active"
                  ? "text-green-600"
                  : point.status === "Low Pressure"
                  ? "text-yellow-600"
                  : "text-red-600"
              }`}
            >
              {point.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WaterPointsMap;
