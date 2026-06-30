// src/pages/admin/StationsManagement.jsx
import React, { useState } from 'react';

const StationsManagement = () => {
  const [stations, setStations] = useState([
    {
      id: 1,
      name: 'Station 1 - Central Market',
      location: { lat: -0.4532, lng: 39.6461 },
      capacity: 10000,
      currentLevel: 6500,
      status: 'operational',
      waterQuality: { pH: 7.2, turbidity: 2.1, status: 'good' },
      lastRefill: '2023-11-10 08:30',
      nextMaintenance: '2023-12-01',
      usage: { daily: 1200, weekly: 8400, monthly: 32000 }
    },
    {
      id: 2,
      name: 'Station 2 - Residential Area A',
      location: { lat: -0.4589, lng: 39.6387 },
      capacity: 8000,
      currentLevel: 1500,
      status: 'low',
      waterQuality: { pH: 6.8, turbidity: 5.3, status: 'fair' },
      lastRefill: '2023-11-09 14:15',
      nextMaintenance: '2023-11-25',
      usage: { daily: 800, weekly: 5600, monthly: 21000 }
    },
    {
      id: 3,
      name: 'Station 3 - School Zone',
      location: { lat: -0.4476, lng: 39.6523 },
      capacity: 12000,
      currentLevel: 0,
      status: 'out-of-service',
      waterQuality: { pH: 0, turbidity: 0, status: 'poor' },
      lastRefill: '2023-11-08 10:45',
      nextMaintenance: '2023-11-15',
      usage: { daily: 0, weekly: 0, monthly: 0 }
    },
    {
      id: 4,
      name: 'Station 4 - Industrial Area',
      location: { lat: -0.4621, lng: 39.6418 },
      capacity: 15000,
      currentLevel: 12000,
      status: 'maintenance',
      waterQuality: { pH: 7.5, turbidity: 1.8, status: 'excellent' },
      lastRefill: '2023-11-10 16:20',
      nextMaintenance: '2023-11-20',
      usage: { daily: 1500, weekly: 10500, monthly: 40000 }
    }
  ]);

  const [showHeatMap, setShowHeatMap] = useState(false);

  const updateStationStatus = (stationId, newStatus) => {
    setStations(stations.map(station => 
      station.id === stationId ? { ...station, status: newStatus } : station
    ));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'operational': return 'bg-green-100 text-green-800';
      case 'low': return 'bg-yellow-100 text-yellow-800';
      case 'maintenance': return 'bg-blue-100 text-blue-800';
      case 'out-of-service': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getWaterQualityColor = (status) => {
    switch (status) {
      case 'excellent': return 'bg-green-100 text-green-800';
      case 'good': return 'bg-blue-100 text-blue-800';
      case 'fair': return 'bg-yellow-100 text-yellow-800';
      case 'poor': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const calculateUsagePercentage = (station) => {
    return (station.usage.monthly / station.capacity) * 100;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Water Stations Management</h1>
            <p className="text-gray-600">Monitor and manage all water stations</p>
          </div>
          <div className="flex space-x-3">
            <button 
              onClick={() => setShowHeatMap(!showHeatMap)}
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium"
            >
              <i className="fas fa-map mr-2"></i>
              {showHeatMap ? 'List View' : 'Heat Map'}
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
              <i className="fas fa-plus mr-2"></i>
              Add Station
            </button>
          </div>
        </div>
      </div>

      {/* Stations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {stations.map((station) => (
          <div key={station.id} className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            {/* Station Header */}
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">{station.name}</h3>
                <p className="text-sm text-gray-600">Capacity: {station.capacity.toLocaleString()}L</p>
              </div>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(station.status)}`}>
                {station.status.replace('-', ' ')}
              </span>
            </div>

            {/* Water Level */}
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Current Level</span>
                <span className="font-medium">{station.currentLevel.toLocaleString()}L ({(station.currentLevel/station.capacity*100).toFixed(0)}%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full ${
                    station.currentLevel/station.capacity > 0.7 ? 'bg-green-500' :
                    station.currentLevel/station.capacity > 0.3 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${(station.currentLevel/station.capacity)*100}%` }}
                ></div>
              </div>
            </div>

            {/* Water Quality */}
            <div className="mb-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Water Quality</span>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getWaterQualityColor(station.waterQuality.status)}`}>
                  {station.waterQuality.status}
                </span>
              </div>
              {station.waterQuality.pH > 0 && (
                <div className="grid grid-cols-2 gap-2 mt-2 text-xs">
                  <div className="text-center p-2 bg-gray-50 rounded">
                    <p className="font-medium">pH Level</p>
                    <p className={station.waterQuality.pH >= 6.5 && station.waterQuality.pH <= 8.5 ? 'text-green-600' : 'text-red-600'}>
                      {station.waterQuality.pH}
                    </p>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded">
                    <p className="font-medium">Turbidity</p>
                    <p className={station.waterQuality.turbidity <= 5 ? 'text-green-600' : 'text-yellow-600'}>
                      {station.waterQuality.turbidity} NTU
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Usage Stats */}
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Usage Statistics</p>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span>Daily:</span>
                  <span>{station.usage.daily}L</span>
                </div>
                <div className="flex justify-between">
                  <span>Monthly Usage:</span>
                  <span className={calculateUsagePercentage(station) > 80 ? 'text-red-600 font-medium' : 'text-gray-600'}>
                    {calculateUsagePercentage(station).toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>

            {/* Last Refill & Maintenance */}
            <div className="text-xs text-gray-500 space-y-1">
              <div className="flex justify-between">
                <span>Last Refill:</span>
                <span>{station.lastRefill}</span>
              </div>
              <div className="flex justify-between">
                <span>Next Maintenance:</span>
                <span className={new Date(station.nextMaintenance) < new Date(Date.now() + 7*24*60*60*1000) ? 'text-red-600' : ''}>
                  {station.nextMaintenance}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-2 mt-4 pt-4 border-t border-gray-200">
              <button className="flex-1 px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
                <i className="fas fa-sync-alt mr-1"></i>
                Refill
              </button>
              <select
                value={station.status}
                onChange={(e) => updateStationStatus(station.id, e.target.value)}
                className="flex-1 px-2 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="operational">Operational</option>
                <option value="maintenance">Maintenance</option>
                <option value="out-of-service">Out of Service</option>
              </select>
            </div>
          </div>
        ))}
      </div>

      {/* Performance Monitoring */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Station Performance Monitoring</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
            <p className="text-2xl font-bold text-green-600">94.2%</p>
            <p className="text-sm text-green-700">Pump Efficiency</p>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-2xl font-bold text-blue-600">2.3h</p>
            <p className="text-sm text-blue-700">Avg Downtime/Day</p>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
            <p className="text-2xl font-bold text-purple-600">18</p>
            <p className="text-sm text-purple-700">Refills This Month</p>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-200">
            <p className="text-2xl font-bold text-orange-600">87.5%</p>
            <p className="text-sm text-orange-700">Overall Uptime</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StationsManagement;