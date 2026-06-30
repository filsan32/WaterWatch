import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Users, 
  Droplets, 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown,
  Clock,
  Map,
  Download,
  Filter
} from 'lucide-react';
import axios from 'axios';
import AdminStatsGrid from '../../components/admin/AdminStatsGrid';
import ReportsChart from '../../components/charts/ReportsChart';
import WaterPointsMap from '../../components/maps/WaterPointsMap';
import RecentActivity from '../../components/admin/RecentActivity';
// import PriorityIssues from '../../components/admin/PriorityIssues';


const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    waterPoints: 0,
    totalReports: 0,
    pendingReports: 0,
    resolvedToday: 0,
    averageResponseTime: 0,
    contaminationRate: 0
  });
  const [timeRange, setTimeRange] = useState('7d');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, [timeRange]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/admin/dashboard', {
        params: { timeRange }
      });
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      change: '+12%',
      trend: 'up',
      icon: <Users className="text-blue-500" size={24} />,
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Water Points',
      value: stats.waterPoints,
      change: '+5%',
      trend: 'up',
      icon: <Droplets className="text-green-500" size={24} />,
      color: 'from-green-500 to-green-600'
    },
    {
      title: 'Pending Reports',
      value: stats.pendingReports,
      change: '-8%',
      trend: 'down',
      icon: <AlertTriangle className="text-orange-500" size={24} />,
      color: 'from-orange-500 to-orange-600'
    },
    {
      title: 'Avg Response Time',
      value: `${stats.averageResponseTime}h`,
      change: '-15%',
      trend: 'down',
      icon: <Clock className="text-purple-500" size={24} />,
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const timeRangeOptions = [
    { value: '24h', label: '24 Hours' },
    { value: '7d', label: '7 Days' },
    { value: '30d', label: '30 Days' },
    { value: '90d', label: '90 Days' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-600">Monitor system performance and manage operations</p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg bg-white"
          >
            {timeRangeOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <Download size={20} />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <AdminStatsGrid stats={statCards} loading={loading} />

      {/* Charts and Map */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Reports Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Reports Overview</h2>
            <Filter size={20} className="text-gray-400" />
          </div>
          <div className="h-80">
            <ReportsChart timeRange={timeRange} />
          </div>
        </div>

        {/* Water Points Map */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Water Points Distribution</h2>
            <Map size={20} className="text-gray-400" />
          </div>
          <div className="h-80 rounded-lg overflow-hidden">
            <WaterPointsMap />
          </div>
        </div>
      </div>

      {/* Lower Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Priority Issues */}
        {/* <div className="lg:col-span-2">
          <PriorityIssues />
        </div> */}

        {/* Recent Activity */}
        <div>
          <RecentActivity />
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Contamination Rate</p>
              <p className="text-2xl font-bold">{stats.contaminationRate}%</p>
            </div>
            <div className={`p-3 rounded-full ${stats.contaminationRate > 10 ? 'bg-red-100' : 'bg-green-100'}`}>
              {stats.contaminationRate > 10 ? (
                <TrendingUp className="text-red-500" />
              ) : (
                <TrendingDown className="text-green-500" />
              )}
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Resolved Today</p>
              <p className="text-2xl font-bold">{stats.resolvedToday}</p>
            </div>
            <div className="p-3 rounded-full bg-blue-100">
              <Clock className="text-blue-500" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Sessions</p>
              <p className="text-2xl font-bold">{stats.activeUsers}</p>
            </div>
            <div className="p-3 rounded-full bg-green-100">
              <Users className="text-green-500" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">System Health</p>
              <p className="text-2xl font-bold">98%</p>
            </div>
            <div className="p-3 rounded-full bg-green-100">
              <div className="w-6 h-6 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;