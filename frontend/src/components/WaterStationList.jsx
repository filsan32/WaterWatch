// src/components/WaterStationList.jsx
import React from 'react';

const WaterStationList = () => {
  const stations = [
    {
      id: 1,
      name: 'Station 1 - Central Market',
      capacity: '10,000L',
      status: 'operational',
      lastRefill: '2 hours ago',
      waterQuality: 'Good'
    },
    {
      id: 2,
      name: 'Station 2 - Residential Area A',
      capacity: '8,000L',
      status: 'maintenance',
      lastRefill: '5 hours ago',
      waterQuality: 'Fair'
    },
    {
      id: 3,
      name: 'Station 3 - School Zone',
      capacity: '12,000L',
      status: 'operational',
      lastRefill: '1 hour ago',
      waterQuality: 'Excellent'
    },
    {
      id: 4,
      name: 'Station 4 - Industrial Area',
      capacity: '15,000L',
      status: 'low',
      lastRefill: '8 hours ago',
      waterQuality: 'Good'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'operational': return 'bg-green-100 text-green-800';
      case 'maintenance': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'operational': return 'Operational';
      case 'maintenance': return 'Under Maintenance';
      case 'low': return 'Low Capacity';
      default: return 'Unknown';
    }
  };

  return (
    <div className="space-y-4">
      {stations.map((station) => (
        <div key={station.id} className="water-station p-4 rounded-lg border border-gray-200">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-semibold text-gray-800">{station.name}</h3>
              <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                <span><i className="fas fa-weight-hanging mr-1"></i> {station.capacity}</span>
                <span><i className="fas fa-clock mr-1"></i> Refilled {station.lastRefill}</span>
                <span><i className="fas fa-vial mr-1"></i> {station.waterQuality}</span>
              </div>
            </div>
            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(station.status)}`}>
              {getStatusText(station.status)}
            </span>
          </div>
          <div className="mt-3 flex space-x-2">
            <button className="text-xs bg-water-500 text-white px-3 py-1 rounded hover:bg-water-600">
              <i className="fas fa-info-circle mr-1"></i> Details
            </button>
            <button className="text-xs bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600">
              <i className="fas fa-directions mr-1"></i> Directions
            </button>
            <button className="text-xs bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
              <i className="fas fa-exclamation-triangle mr-1"></i> Report Issue
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default WaterStationList;