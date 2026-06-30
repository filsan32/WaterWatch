// src/pages/user/WaterTracker.jsx
import React, { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
);

const WaterTracker = () => {
  const [timeRange, setTimeRange] = useState('monthly');
  const [selectedStation, setSelectedStation] = useState(null);
  const [loading, setLoading] = useState(false);

  // Static water stations data (works without backend)
  const waterStations = [
    {
      id: 1,
      name: 'Central Market Station',
      capacity: 15000,
      currentLevel: 78,
      status: 'operational',
      waterQuality: 'Excellent',
      lastRefill: '2 hours ago'
    },
    {
      id: 2,
      name: 'Residential Area Station',
      capacity: 10000,
      currentLevel: 45,
      status: 'low',
      waterQuality: 'Good',
      lastRefill: '8 hours ago'
    },
    {
      id: 3,
      name: 'School Zone Station',
      capacity: 8000,
      currentLevel: 0,
      status: 'maintenance',
      waterQuality: 'Fair',
      lastRefill: '1 day ago'
    },
    {
      id: 4,
      name: 'Hospital Area Station',
      capacity: 12000,
      currentLevel: 92,
      status: 'operational',
      waterQuality: 'Excellent',
      lastRefill: '4 hours ago'
    },
    {
      id: 5,
      name: 'Industrial Area Station',
      capacity: 20000,
      currentLevel: 63,
      status: 'operational',
      waterQuality: 'Good',
      lastRefill: '6 hours ago'
    }
  ];

  // Water consumption data (static - works without backend)
  const consumptionData = {
    daily: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      data: [120, 150, 180, 90, 200, 170, 140],
      average: 150
    },
    weekly: {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      data: [980, 1100, 890, 1200],
      average: 1042
    },
    monthly: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      data: [4200, 3800, 4500, 4100, 3900, 4300, 4600, 4400, 4200, 3800, 4100, 4300],
      average: 4180
    }
  };

  // User stats (static - works without backend)
  const userStats = {
    monthlyAllocation: 5000,
    usedThisMonth: 3800,
    remaining: 1200,
    percentageUsed: 76,
    changeVsLastMonth: -15
  };

  const currentData = consumptionData[timeRange];

  const chartData = {
    labels: currentData.labels,
    datasets: [
      {
        label: 'Water Consumption (Liters)',
        data: currentData.data,
        backgroundColor: 'rgba(14, 165, 233, 0.6)',
        borderColor: 'rgba(14, 165, 233, 1)',
        borderWidth: 2,
        borderRadius: 4,
      },
      {
        label: 'Average',
        data: Array(currentData.labels.length).fill(currentData.average),
        borderColor: 'rgba(239, 68, 68, 1)',
        borderWidth: 2,
        borderDash: [5, 5],
        fill: false,
        pointRadius: 0,
        type: 'line'
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: `Water Consumption - ${timeRange.charAt(0).toUpperCase() + timeRange.slice(1)}`
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Liters'
        }
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'operational': return 'bg-green-100 text-green-800';
      case 'low': return 'bg-yellow-100 text-yellow-800';
      case 'maintenance': return 'bg-orange-100 text-orange-800';
      case 'out-of-service': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Water Tracker</h1>
            <p className="text-gray-600">Monitor water consumption and station status</p>
          </div>
          <div className="flex space-x-3">
            {['daily', 'weekly', 'monthly'].map(range => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-lg font-medium capitalize ${
                  timeRange === range
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
          <div className="h-80">
            <Bar data={chartData} options={chartOptions} />
          </div>
        </div>

        {/* Current Stats */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Current Usage</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>Monthly Allocation</span>
                <span>{userStats.monthlyAllocation.toLocaleString()}L</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full" 
                  style={{ width: `${userStats.percentageUsed}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>{userStats.usedThisMonth.toLocaleString()}L used</span>
                <span>{userStats.remaining.toLocaleString()}L remaining</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 p-3 rounded-lg text-center">
                <p className="text-2xl font-bold text-blue-600">{(userStats.usedThisMonth / 1000).toFixed(1)}m³</p>
                <p className="text-xs text-gray-600">This Month</p>
              </div>
              <div className="bg-green-50 p-3 rounded-lg text-center">
                <p className="text-2xl font-bold text-green-600">{Math.abs(userStats.changeVsLastMonth)}%</p>
                <p className="text-xs text-gray-600">vs Last Month</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Water Stations */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Water Stations Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {waterStations.map((station) => (
            <div 
              key={station.id}
              className={`border rounded-lg p-4 cursor-pointer transition-all hover:shadow-md ${
                selectedStation === station.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
              }`}
              onClick={() => setSelectedStation(station.id === selectedStation ? null : station.id)}
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-medium text-gray-800 text-sm">{station.name}</h4>
                <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(station.status)}`}>
                  {station.status}
                </span>
              </div>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Water Level</span>
                    <span className="font-medium">{station.currentLevel}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        station.currentLevel > 70 ? 'bg-green-500' :
                        station.currentLevel > 30 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${station.currentLevel}%` }}
                    ></div>
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Quality:</span>
                  <span className="font-medium">{station.waterQuality}</span>
                </div>
                <div className="text-xs text-gray-500">
                  Last refill: {station.lastRefill}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Water Saving Tips */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Water Saving Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            'Fix leaking taps to save up to 20 liters per day',
            'Take shorter showers to reduce water usage',
            'Use a bucket instead of hose for cleaning',
            'Collect rainwater for gardening purposes',
            'Install water-efficient showerheads',
            'Turn off tap while brushing teeth'
          ].map((tip, index) => (
            <div key={index} className="flex items-start space-x-3 p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="text-green-500 text-xl">💡</div>
              <p className="text-sm text-gray-700">{tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WaterTracker;