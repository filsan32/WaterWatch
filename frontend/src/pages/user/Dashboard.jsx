// src/pages/user/Dashboard.jsx (updated version)
import React from 'react';
import { Link } from 'react-router-dom';
import WaterStationMap from '../../components/WaterStationMap';

const Dashboard = () => {
  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h1 className="text-2xl font-bold text-gray-800">Water Management Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome to Garissa Community Water Portal</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Active Stations', value: '12', icon: '💧', color: 'bg-blue-500' },
          { title: 'Water Level', value: '78%', icon: '📊', color: 'bg-green-500' },
          { title: 'Today\'s Usage', value: '4500L', icon: '⚡', color: 'bg-orange-500' },
          { title: 'Issues Reported', value: '3', icon: '⚠️', color: 'bg-red-500' },
        ].map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
              </div>
              <div className={`${stat.color} w-12 h-12 rounded-full flex items-center justify-center text-white`}>
                <span className="text-xl">{stat.icon}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link 
            to="/dashboard/report-issue"
            className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
          >
            <div className="text-2xl mb-2">💧</div>
            <p className="text-sm font-medium text-gray-800">Report Issue</p>
          </Link>
          <Link 
            to="/dashboard/bills"
            className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-green-50 hover:border-green-300 transition-colors"
          >
            <div className="text-2xl mb-2">📝</div>
            <p className="text-sm font-medium text-gray-800">View Bills</p>
          </Link>
          <Link 
            to="/dashboard/water-tracker"
            className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-purple-50 hover:border-purple-300 transition-colors"
          >
            <div className="text-2xl mb-2">📊</div>
            <p className="text-sm font-medium text-gray-800">Water Tracker</p>
          </Link>
          <Link 
            to="/dashboard/community"
            className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-orange-50 hover:border-orange-300 transition-colors"
          >
            <div className="text-2xl mb-2">💬</div>
            <p className="text-sm font-medium text-gray-800">Community Forum</p>
          </Link>
        </div>
      </div>

      {/* Water Stations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WaterStationMap />
        {/* Map View */}
        {/* <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Water Stations Map</h2>
          <div className="h-96 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-2">🗺️</div>
              <p className="text-gray-500">Interactive map showing all water stations</p>
              <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                View Full Map
              </button>
            </div>
          </div>
        </div> */}

        {/* Stations List */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Water Stations List</h2>
          <div className="space-y-3">
            {[
              { name: 'Station 1 - Central Market', status: 'Active', capacity: '85%', users: 120 },
              { name: 'Station 2 - Residential Area', status: 'Active', capacity: '67%', users: 85 },
              { name: 'Station 3 - School Zone', status: 'Maintenance', capacity: '0%', users: 0 },
              { name: 'Station 4 - Hospital Area', status: 'Active', capacity: '92%', users: 150 },
            ].map((station, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div>
                  <p className="font-medium text-gray-800">{station.name}</p>
                  <div className="flex items-center space-x-4 mt-1">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      station.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {station.status}
                    </span>
                    <span className="text-xs text-gray-500">Capacity: {station.capacity}</span>
                    <span className="text-xs text-gray-500">Users: {station.users}</span>
                  </div>
                </div>
                <Link 
                  to="/dashboard/water-tracker"
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  Track Usage
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h2>
        <div className="space-y-4">
          {[
            { 
              type: 'payment', 
              message: 'Payment of KES 450 received from Ahmed Mohamed', 
              time: '2 hours ago', 
              status: 'success',
              icon: '💰'
            },
            { 
              type: 'issue', 
              message: 'Low pressure reported at Station 3', 
              time: '5 hours ago', 
              status: 'pending',
              icon: '⚠️'
            },
            { 
              type: 'maintenance', 
              message: 'Tanker refill completed at Station 1', 
              time: '1 day ago', 
              status: 'completed',
              icon: '🚚'
            },
            { 
              type: 'new_user', 
              message: 'New user registered: Fatima Hassan', 
              time: '2 days ago', 
              status: 'success',
              icon: '👤'
            },
          ].map((activity, index) => (
            <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="text-2xl">{activity.icon}</div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">{activity.message}</p>
                <p className="text-xs text-gray-500">{activity.time}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${
                activity.status === 'success' ? 'bg-green-100 text-green-800' : 
                activity.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
                'bg-blue-100 text-blue-800'
              }`}>
                {activity.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;