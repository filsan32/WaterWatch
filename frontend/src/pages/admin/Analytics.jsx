// src/pages/admin/Analytics.jsx
import React, { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import toast from 'react-hot-toast';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('monthly');
  const [loading, setLoading] = useState(true);
  const [analyticsData, setAnalyticsData] = useState({
    revenue: [],
    usage: [],
    issues: [],
    users: []
  });
  const [kpis, setKpis] = useState({
    totalRevenue: 0,
    activeUsers: 0,
    issuesResolved: 0,
    waterSaved: 0
  });

  const getAuthHeaders = () => {
    const token = localStorage.getItem('adminToken') || localStorage.getItem('token');
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  };

  // Fetch analytics data from backend
  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      
      // Fetch revenue data
      const revenueRes = await fetch(`http://localhost:5000/api/analytics/revenue?range=${timeRange}`, {
        headers: getAuthHeaders()
      });
      const revenueData = revenueRes.ok ? await revenueRes.json() : { data: [185000, 192000, 178000, 210000, 225000, 245800] };
      
      // Fetch usage data
      const usageRes = await fetch(`http://localhost:5000/api/analytics/usage?range=${timeRange}`, {
        headers: getAuthHeaders()
      });
      const usageData = usageRes.ok ? await usageRes.json() : { data: [1200, 1900, 1500, 2100, 1800, 2400, 2200, 2600, 2300, 2800, 2500] };
      
      // Fetch issue distribution
      const issuesRes = await fetch(`http://localhost:5000/api/analytics/issues`, {
        headers: getAuthHeaders()
      });
      const issuesData = issuesRes.ok ? await issuesRes.json() : { data: [45, 32, 28, 51, 12] };
      
      // Fetch KPI data
      const kpiRes = await fetch(`http://localhost:5000/api/analytics/kpis`, {
        headers: getAuthHeaders()
      });
      const kpiData = kpiRes.ok ? await kpiRes.json() : {
        totalRevenue: 1200000,
        activeUsers: 1248,
        issuesResolved: 89,
        waterSaved: 25000
      };
      
      setKpis(kpiData);
      setAnalyticsData({
        revenue: revenueData.data || revenueData,
        usage: usageData.data || usageData,
        issues: issuesData.data || issuesData,
        users: [150, 230, 180, 280]
      });
      
    } catch (error) {
      console.error('Error fetching analytics:', error);
      // Use mock data if API fails
      setAnalyticsData({
        revenue: [185000, 192000, 178000, 210000, 225000, 245800],
        usage: [1200, 1900, 1500, 2100, 1800, 2400, 2200, 2600, 2300, 2800, 2500],
        issues: [45, 32, 28, 51, 12],
        users: [150, 230, 180, 280]
      });
      setKpis({
        totalRevenue: 1200000,
        activeUsers: 1248,
        issuesResolved: 89,
        waterSaved: 25000
      });
      toast.error('Using demo data. Connect backend for real analytics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, [timeRange]);

  // Chart data configurations
  const usageTrendData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
    datasets: [
      {
        label: 'Water Consumption (m³)',
        data: analyticsData.usage,
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const revenueData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Revenue (KES)',
        data: analyticsData.revenue,
        backgroundColor: 'rgba(34, 197, 94, 0.8)',
        borderColor: 'rgb(34, 197, 94)',
        borderWidth: 2
      }
    ]
  };

  const issueDistributionData = {
    labels: ['Broken Pipe', 'No Water', 'Dirty Water', 'Low Pressure', 'Other'],
    datasets: [
      {
        data: analyticsData.issues,
        backgroundColor: [
          'rgba(239, 68, 68, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(139, 92, 246, 0.8)',
        ]
      }
    ]
  };

  const userGrowthData = {
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    datasets: [
      {
        label: 'New Users',
        data: analyticsData.users,
        backgroundColor: 'rgba(168, 85, 247, 0.8)',
      },
      {
        label: 'Active Users',
        data: [890, 1020, 980, kpis.activeUsers],
        backgroundColor: 'rgba(14, 165, 233, 0.8)',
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
    },
  };

  const kpiCards = [
    { title: 'Total Revenue', value: `KES ${(kpis.totalRevenue / 1000).toFixed(0)}K`, change: '+15%', icon: 'fas fa-money-bill-wave', color: 'green' },
    { title: 'Active Users', value: kpis.activeUsers.toLocaleString(), change: '+8%', icon: 'fas fa-users', color: 'blue' },
    { title: 'Issues Resolved', value: `${kpis.issuesResolved}%`, change: '+5%', icon: 'fas fa-check-circle', color: 'green' },
    { title: 'Water Saved', value: `${(kpis.waterSaved / 1000).toFixed(0)}KL`, change: '+12%', icon: 'fas fa-tint', color: 'teal' }
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Analytics & Insights</h1>
            <p className="text-gray-600">Comprehensive analytics for Garissa Water Management</p>
          </div>
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="weekly">Last 7 Days</option>
            <option value="monthly">Last 30 Days</option>
            <option value="quarterly">Last Quarter</option>
            <option value="yearly">Last Year</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiCards.map((card, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{card.title}</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{card.value}</p>
                <p className={`text-sm font-medium ${
                  card.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                }`}>
                  {card.change} from last period
                </p>
              </div>
              <div className={`rounded-lg p-3 ${
                card.color === 'green' ? 'bg-green-500' :
                card.color === 'blue' ? 'bg-blue-500' :
                'bg-teal-500'
              }`}>
                <i className={`${card.icon} text-white text-xl`}></i>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Water Usage Trend */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Water Usage Trend</h3>
          <div className="h-80">
            <Line data={usageTrendData} options={chartOptions} />
          </div>
        </div>

        {/* Revenue Growth */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Revenue Growth</h3>
          <div className="h-80">
            <Bar data={revenueData} options={chartOptions} />
          </div>
        </div>

        {/* Issue Distribution */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Issue Distribution</h3>
          <div className="h-80">
            <Doughnut data={issueDistributionData} options={chartOptions} />
          </div>
        </div>

        {/* User Growth */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">User Growth</h3>
          <div className="h-80">
            <Bar data={userGrowthData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h4 className="font-semibold text-gray-800 mb-4">System Performance</h4>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Uptime</span>
                <span>98.7%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '98.7%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Response Time</span>
                <span>2.3s</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Data Accuracy</span>
                <span>99.2%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '99.2%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h4 className="font-semibold text-gray-800 mb-4">Quick Insights</h4>
          <div className="space-y-3">
            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
              <i className="fas fa-check-circle text-green-600"></i>
              <div>
                <p className="text-sm font-medium text-green-800">Peak hours identified</p>
                <p className="text-xs text-green-600">7-9 AM, 6-8 PM</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
              <i className="fas fa-lightbulb text-blue-600"></i>
              <div>
                <p className="text-sm font-medium text-blue-800">Efficiency improved</p>
                <p className="text-xs text-blue-600">15% reduction in water loss</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-orange-50 rounded-lg">
              <i className="fas fa-exclamation-triangle text-orange-600"></i>
              <div>
                <p className="text-sm font-medium text-orange-800">Maintenance due</p>
                <p className="text-xs text-orange-600">3 stations need service</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h4 className="font-semibold text-gray-800 mb-4">Audit Trail</h4>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span>Last system update</span>
              <span className="text-gray-600">2 hours ago</span>
            </div>
            <div className="flex justify-between">
              <span>Data exports</span>
              <span className="text-gray-600">18 this month</span>
            </div>
            <div className="flex justify-between">
              <span>Admin logins</span>
              <span className="text-gray-600">47 today</span>
            </div>
            <div className="flex justify-between">
              <span>API calls</span>
              <span className="text-gray-600">1,248 today</span>
            </div>
            <div className="flex justify-between">
              <span>Error rate</span>
              <span className="text-green-600">0.2%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;