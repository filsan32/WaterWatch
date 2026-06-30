// src/pages/admin/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import toast from 'react-hot-toast';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const [timeRange, setTimeRange] = useState('monthly');
  const [loading, setLoading] = useState(true);
  const [showExportDropdown, setShowExportDropdown] = useState(false);
  const [dashboardData, setDashboardData] = useState({
    issuesByType: { labels: [], data: [] },
    paymentStats: { labels: [], paid: [], partial: [], unpaid: [] },
    stationStatus: { labels: [], data: [] },
    quickStats: {
      totalIssues: 0,
      resolvedIssues: 0,
      totalRevenue: 0,
      activeUsers: 0
    },
    recentIssues: []
  });

  const getAuthHeaders = () => {
    const token = localStorage.getItem('adminToken') || localStorage.getItem('token');
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  };

  // Fetch dashboard data
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch issues statistics
      const issuesRes = await fetch('http://localhost:5000/api/admin/issues/stats', {
        headers: getAuthHeaders()
      });
      const issuesStats = issuesRes.ok ? await issuesRes.json() : null;
      
      // Fetch payment statistics
      const paymentsRes = await fetch('http://localhost:5000/api/admin/payments/stats', {
        headers: getAuthHeaders()
      });
      const paymentStats = paymentsRes.ok ? await paymentsRes.json() : null;
      
      // Fetch user statistics
      const usersRes = await fetch('http://localhost:5000/api/admin/users/stats', {
        headers: getAuthHeaders()
      });
      const userStats = usersRes.ok ? await usersRes.json() : null;
      
      // Fetch recent issues
      const recentRes = await fetch('http://localhost:5000/api/admin/issues/recent?limit=5', {
        headers: getAuthHeaders()
      });
      const recentIssues = recentRes.ok ? await recentRes.json() : [];
      
      // Process issues by type
      const issuesByTypeData = issuesStats?.byType || {
        'broken-pipe': 45, 'no-water': 32, 'dirty-water': 28, 'low-pressure': 51, 'other': 12
      };
      
      const issueLabels = {
        'broken-pipe': 'Broken Pipe',
        'no-water': 'No Water',
        'dirty-water': 'Dirty Water',
        'low-pressure': 'Low Pressure',
        'other': 'Other'
      };
      
      // Process station status
      const stationRes = await fetch('http://localhost:5000/api/admin/stations/stats', {
        headers: getAuthHeaders()
      });
      const stationStats = stationRes.ok ? await stationRes.json() : {
        operational: 15, maintenance: 3, low: 2, outOfService: 1
      };
      
      setDashboardData({
        issuesByType: {
          labels: Object.keys(issuesByTypeData).map(key => issueLabels[key] || key),
          data: Object.values(issuesByTypeData)
        },
        paymentStats: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          paid: paymentStats?.monthlyPaid || [65, 59, 80, 81, 56, 72],
          partial: paymentStats?.monthlyPartial || [28, 48, 40, 19, 30, 24],
          unpaid: paymentStats?.monthlyUnpaid || [12, 15, 8, 12, 20, 18]
        },
        stationStatus: {
          labels: ['Operational', 'Maintenance', 'Low Capacity', 'Out of Service'],
          data: [
            stationStats.operational || 15,
            stationStats.maintenance || 3,
            stationStats.low || 2,
            stationStats.outOfService || 1
          ]
        },
        quickStats: {
          totalIssues: issuesStats?.total || 168,
          resolvedIssues: issuesStats?.resolved || 142,
          totalRevenue: paymentStats?.totalRevenue || 245800,
          activeUsers: userStats?.activeUsers || 1248
        },
        recentIssues: recentIssues.data || []
      });
      
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Fallback to mock data if API fails
      setDashboardData({
        issuesByType: {
          labels: ['Broken Pipe', 'No Water', 'Dirty Water', 'Low Pressure', 'Other'],
          data: [45, 32, 28, 51, 12]
        },
        paymentStats: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          paid: [65, 59, 80, 81, 56, 72],
          partial: [28, 48, 40, 19, 30, 24],
          unpaid: [12, 15, 8, 12, 20, 18]
        },
        stationStatus: {
          labels: ['Operational', 'Maintenance', 'Low Capacity', 'Out of Service'],
          data: [15, 3, 2, 1]
        },
        quickStats: {
          totalIssues: 168,
          resolvedIssues: 142,
          totalRevenue: 245800,
          activeUsers: 1248
        },
        recentIssues: []
      });
      toast.error('Using demo data. Connect backend for real analytics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [timeRange]);

  // Export Report as CSV
  const exportAsCSV = () => {
    try {
      const reportDate = new Date().toLocaleString();
      let csvContent = `Garissa Water Management System - Admin Report\n`;
      csvContent += `Generated: ${reportDate}\n`;
      csvContent += `Time Range: ${timeRange}\n\n`;
      
      csvContent += `=== QUICK STATISTICS ===\n`;
      csvContent += `Total Issues,${dashboardData.quickStats.totalIssues}\n`;
      csvContent += `Resolved Issues,${dashboardData.quickStats.resolvedIssues}\n`;
      csvContent += `Total Revenue,KES ${dashboardData.quickStats.totalRevenue.toLocaleString()}\n`;
      csvContent += `Active Users,${dashboardData.quickStats.activeUsers}\n\n`;
      
      csvContent += `=== ISSUES BY TYPE ===\n`;
      dashboardData.issuesByType.labels.forEach((label, index) => {
        csvContent += `${label},${dashboardData.issuesByType.data[index]}\n`;
      });
      
      csvContent += `\n=== PAYMENT STATISTICS ===\n`;
      csvContent += `Month,Paid,Partial,Unpaid\n`;
      dashboardData.paymentStats.labels.forEach((label, index) => {
        csvContent += `${label},${dashboardData.paymentStats.paid[index]},${dashboardData.paymentStats.partial[index]},${dashboardData.paymentStats.unpaid[index]}\n`;
      });
      
      csvContent += `\n=== STATION STATUS ===\n`;
      dashboardData.stationStatus.labels.forEach((label, index) => {
        csvContent += `${label},${dashboardData.stationStatus.data[index]}\n`;
      });
      
      if (dashboardData.recentIssues.length > 0) {
        csvContent += `\n=== RECENT ISSUES ===\n`;
        csvContent += `Type,Location,Priority,Status,Date\n`;
        dashboardData.recentIssues.forEach(issue => {
          csvContent += `"${issue.issueType || issue.title}","${issue.location || 'N/A'}","${issue.priority || 'medium'}","${issue.status}","${new Date(issue.createdAt).toLocaleDateString()}"\n`;
        });
      }
      
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `admin_report_${new Date().toISOString().slice(0,19)}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      toast.success('CSV Report exported successfully!');
      setShowExportDropdown(false);
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export report');
    }
  };

  // Export Report as HTML
  const exportAsHTML = () => {
    try {
      const reportDate = new Date().toLocaleString();
      
      const htmlContent = `<!DOCTYPE html>
      <html>
      <head>
        <title>Admin Report - Garissa Water</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 40px; }
          h1 { color: #1e40af; }
          h2 { color: #3b82f6; margin-top: 30px; }
          table { border-collapse: collapse; width: 100%; margin: 15px 0; }
          th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
          th { background-color: #3b82f6; color: white; }
          .stats-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 15px; margin: 20px 0; }
          .stat-card { background: #f3f4f6; padding: 15px; border-radius: 8px; text-align: center; }
          .stat-number { font-size: 28px; font-weight: bold; color: #1e40af; }
          .footer { margin-top: 40px; text-align: center; color: #6b7280; border-top: 1px solid #ddd; padding-top: 20px; }
        </style>
      </head>
      <body>
        <h1>Garissa Water Management System</h1>
        <h2>Admin Report</h2>
        <p><strong>Generated:</strong> ${reportDate}</p>
        <p><strong>Time Range:</strong> ${timeRange}</p>
        
        <h2>Quick Statistics</h2>
        <div class="stats-grid">
          <div class="stat-card"><div class="stat-number">${dashboardData.quickStats.totalIssues}</div><div>Total Issues</div></div>
          <div class="stat-card"><div class="stat-number">${dashboardData.quickStats.resolvedIssues}</div><div>Resolved Issues</div></div>
          <div class="stat-card"><div class="stat-number">KES ${dashboardData.quickStats.totalRevenue.toLocaleString()}</div><div>Total Revenue</div></div>
          <div class="stat-card"><div class="stat-number">${dashboardData.quickStats.activeUsers.toLocaleString()}</div><div>Active Users</div></div>
        </div>
        
        <h2>Issues by Type</h2>
        <table>
          <tr><th>Issue Type</th><th>Count</th></tr>
          ${dashboardData.issuesByType.labels.map((label, i) => `<tr><td>${label}</td><td>${dashboardData.issuesByType.data[i]}</td></tr>`).join('')}
        </table>
        
        <h2>Payment Statistics</h2>
        <table>
          <tr><th>Month</th><th>Paid</th><th>Partial</th><th>Unpaid</th></tr>
          ${dashboardData.paymentStats.labels.map((label, i) => `<tr><td>${label}</td><td>${dashboardData.paymentStats.paid[i]}</td><td>${dashboardData.paymentStats.partial[i]}</td><td>${dashboardData.paymentStats.unpaid[i]}</td></tr>`).join('')}
        </table>
        
        <h2>Station Status</h2>
        <table>
          <tr><th>Status</th><th>Count</th></tr>
          ${dashboardData.stationStatus.labels.map((label, i) => `<tr><td>${label}</td><td>${dashboardData.stationStatus.data[i]}</td></tr>`).join('')}
        </table>
        
        <div class="footer">
          <p>Generated by Garissa Water Management System</p>
        </div>
      </body>
      </html>`;
      
      const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `admin_report_${new Date().toISOString().slice(0,19)}.html`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      toast.success('HTML Report exported successfully!');
      setShowExportDropdown(false);
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export report');
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showExportDropdown && !event.target.closest('.export-dropdown')) {
        setShowExportDropdown(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [showExportDropdown]);

  const issuesData = {
    labels: dashboardData.issuesByType.labels,
    datasets: [
      {
        label: 'Number of Issues',
        data: dashboardData.issuesByType.data,
        backgroundColor: [
          'rgba(239, 68, 68, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(139, 92, 246, 0.8)',
        ],
        borderColor: [
          'rgb(239, 68, 68)',
          'rgb(59, 130, 246)',
          'rgb(34, 197, 94)',
          'rgb(245, 158, 11)',
          'rgb(139, 92, 246)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const paymentsData = {
    labels: dashboardData.paymentStats.labels,
    datasets: [
      {
        label: 'Paid',
        data: dashboardData.paymentStats.paid,
        backgroundColor: 'rgba(34, 197, 94, 0.8)',
      },
      {
        label: 'Partial',
        data: dashboardData.paymentStats.partial,
        backgroundColor: 'rgba(245, 158, 11, 0.8)',
      },
      {
        label: 'Unpaid',
        data: dashboardData.paymentStats.unpaid,
        backgroundColor: 'rgba(239, 68, 68, 0.8)',
      },
    ],
  };

  const stationStatusData = {
    labels: dashboardData.stationStatus.labels,
    datasets: [
      {
        data: dashboardData.stationStatus.data,
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(239, 68, 68, 0.8)',
        ],
        borderColor: [
          'rgb(34, 197, 94)',
          'rgb(245, 158, 11)',
          'rgb(59, 130, 246)',
          'rgb(239, 68, 68)',
        ],
        borderWidth: 2,
      },
    ],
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

  const quickStats = [
    {
      title: 'Total Issues',
      value: dashboardData.quickStats.totalIssues,
      change: '+12%',
      trend: 'up',
      icon: 'fas fa-exclamation-triangle',
      color: 'bg-red-500'
    },
    {
      title: 'Resolved Issues',
      value: dashboardData.quickStats.resolvedIssues,
      change: '+8%',
      trend: 'up',
      icon: 'fas fa-check-circle',
      color: 'bg-green-500'
    },
    {
      title: 'Total Revenue',
      value: `KES ${dashboardData.quickStats.totalRevenue.toLocaleString()}`,
      change: '+15%',
      trend: 'up',
      icon: 'fas fa-money-bill-wave',
      color: 'bg-blue-500'
    },
    {
      title: 'Active Users',
      value: dashboardData.quickStats.activeUsers.toLocaleString(),
      change: '+5%',
      trend: 'up',
      icon: 'fas fa-users',
      color: 'bg-purple-500'
    }
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'approved': return 'bg-purple-100 text-purple-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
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
    <div className="space-y-6 w-full">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm p-6 w-full">
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
            <p className="text-gray-600">Overview of Garissa Water Management System</p>
          </div>
          <div className="flex space-x-3">
            <select 
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="daily">Today</option>
              <option value="weekly">This Week</option>
              <option value="monthly">This Month</option>
              <option value="yearly">This Year</option>
            </select>
            
            {/* Export Dropdown */}
            <div className="relative export-dropdown">
              <button
                onClick={() => setShowExportDropdown(!showExportDropdown)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center"
              >
                <i className="fas fa-download mr-2"></i>
                Export Report
                <i className="fas fa-chevron-down ml-2 text-sm"></i>
              </button>
              
              {showExportDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border">
                  <button
                    onClick={exportAsCSV}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-t-md"
                  >
                    <i className="fas fa-file-csv mr-2 text-green-600"></i>
                    Export as CSV
                  </button>
                  <button
                    onClick={exportAsHTML}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-b-md"
                  >
                    <i className="fas fa-file-alt mr-2 text-blue-600"></i>
                    Export as HTML
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
                <p className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change} from last period
                </p>
              </div>
              <div className={`${stat.color} rounded-lg p-3`}>
                <i className={`${stat.icon} text-white text-xl`}></i>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Issues by Type */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Issues by Type</h3>
          <div className="h-80">
            <Bar data={issuesData} options={chartOptions} />
          </div>
        </div>

        {/* Payment Status */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Payment Statistics</h3>
          <div className="h-80">
            <Bar data={paymentsData} options={chartOptions} />
          </div>
        </div>

        {/* Station Status */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Water Station Status</h3>
          <div className="h-80">
            <Doughnut data={stationStatusData} options={chartOptions} />
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Issues</h3>
          <div className="space-y-4">
            {dashboardData.recentIssues.length === 0 ? (
              <div className="text-center py-8 text-gray-500">No recent issues</div>
            ) : (
              dashboardData.recentIssues.map((issue) => (
                <div key={issue._id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors flex-wrap gap-2">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${
                      issue.priority === 'urgent' ? 'bg-red-500' :
                      issue.priority === 'high' ? 'bg-orange-500' :
                      issue.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                    }`}></div>
                    <div>
                      <p className="font-medium text-gray-800">{issue.issueType || issue.title}</p>
                      <p className="text-sm text-gray-600">{issue.location || 'No location'}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 flex-wrap gap-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(issue.priority)}`}>
                      {issue.priority || 'medium'}
                    </span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(issue.status)}`}>
                      {issue.status}
                    </span>
                    <span className="text-sm text-gray-500">
                      {new Date(issue.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
          <button className="w-full mt-4 py-2 text-blue-600 hover:text-blue-700 font-medium border border-dashed border-gray-300 rounded-lg hover:border-blue-300 transition-colors">
            <i className="fas fa-plus mr-2"></i>
            View All Issues
          </button>
        </div>
      </div>

      {/* AI Predictions Section */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">AI-Powered Predictions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <i className="fas fa-exclamation-triangle text-yellow-600 text-xl"></i>
              <div>
                <p className="font-semibold text-yellow-800">Station 4</p>
                <p className="text-sm text-yellow-700">Likely to run out in 48 hours</p>
              </div>
            </div>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <i className="fas fa-chart-line text-blue-600 text-xl"></i>
              <div>
                <p className="font-semibold text-blue-800">High Demand</p>
                <p className="text-sm text-blue-700">Expected peak usage tomorrow</p>
              </div>
            </div>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <i className="fas fa-check-circle text-green-600 text-xl"></i>
              <div>
                <p className="font-semibold text-green-800">All Systems Normal</p>
                <p className="text-sm text-green-700">Optimal performance expected</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;