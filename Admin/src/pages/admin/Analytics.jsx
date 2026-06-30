import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Users,
  Droplets,
  AlertTriangle,
  Calendar,
  Filter,
  Download,
  RefreshCw,
  Map,
  PieChart
} from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-hot-toast';

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [timeRange, setTimeRange] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('reports');
  const [loading, setLoading] = useState(true);
  const [chartType, setChartType] = useState('line');

  const timeRangeOptions = [
    { value: '24h', label: '24 Hours' },
    { value: '7d', label: '7 Days' },
    { value: '30d', label: '30 Days' },
    { value: '90d', label: '90 Days' },
    { value: '1y', label: '1 Year' },
  ];

  const metricOptions = [
    { value: 'reports', label: 'Reports', icon: <AlertTriangle size={20} />, color: 'text-blue-600' },
    { value: 'users', label: 'Users', icon: <Users size={20} />, color: 'text-green-600' },
    { value: 'water_points', label: 'Water Points', icon: <Droplets size={20} />, color: 'text-purple-600' },
    { value: 'response_time', label: 'Response Time', icon: <TrendingUp size={20} />, color: 'text-orange-600' },
  ];

  useEffect(() => {
    fetchAnalytics();
  }, [timeRange]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/admin/analytics', {
        params: { timeRange }
      });
      setAnalytics(response.data);
    } catch (error) {
      toast.error('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  const exportAnalytics = async () => {
    try {
      const response = await axios.get('/api/admin/analytics/export', {
        params: { timeRange },
        responseType: 'blob'
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `analytics-${timeRange}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      toast.error('Failed to export analytics');
    }
  };

  const renderMetricCards = () => {
    if (!analytics) return null;

    const metrics = [
      {
        title: 'Total Reports',
        value: analytics.totalReports,
        change: analytics.reportGrowth,
        trend: analytics.reportGrowth >= 0 ? 'up' : 'down',
        icon: <AlertTriangle className="text-orange-500" size={24} />,
        color: 'bg-orange-50'
      },
      {
        title: 'Active Users',
        value: analytics.activeUsers,
        change: analytics.userGrowth,
        trend: analytics.userGrowth >= 0 ? 'up' : 'down',
        icon: <Users className="text-green-500" size={24} />,
        color: 'bg-green-50'
      },
      {
        title: 'Water Points',
        value: analytics.waterPoints,
        change: analytics.waterPointGrowth,
        trend: analytics.waterPointGrowth >= 0 ? 'up' : 'down',
        icon: <Droplets className="text-blue-500" size={24} />,
        color: 'bg-blue-50'
      },
      {
        title: 'Avg Response Time',
        value: `${analytics.avgResponseTime}h`,
        change: analytics.responseTimeChange,
        trend: analytics.responseTimeChange <= 0 ? 'up' : 'down',
        icon: <TrendingUp className="text-purple-500" size={24} />,
        color: 'bg-purple-50'
      },
    ];

    return metrics.map((metric, index) => (
      <div key={index} className={`${metric.color} p-6 rounded-xl`}>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-gray-600">{metric.title}</p>
            <p className="text-3xl font-bold mt-2">{metric.value}</p>
            <div className="flex items-center mt-2">
              {metric.trend === 'up' ? (
                <TrendingUp className="text-green-500 mr-1" size={16} />
              ) : (
                <TrendingDown className="text-red-500 mr-1" size={16} />
              )}
              <span className={`text-sm font-medium ${
                metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {metric.change > 0 ? '+' : ''}{metric.change}%
              </span>
              <span className="text-sm text-gray-500 ml-2">vs last period</span>
            </div>
          </div>
          {metric.icon}
        </div>
      </div>
    ));
  };

  const renderHeatmap = () => {
    if (!analytics?.heatmap) return null;

    return (
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-lg font-bold">Report Heatmap</h3>
            <p className="text-gray-600">Geographic distribution of reports</p>
          </div>
          <Map className="text-gray-400" size={24} />
        </div>
        <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
          {/* Heatmap visualization would go here */}
          <div className="text-center">
            <Map size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600">Heatmap visualization</p>
          </div>
        </div>
      </div>
    );
  };

  const renderTopMetrics = () => {
    if (!analytics) return null;

    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Zones */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-bold mb-4">Top Zones by Reports</h3>
          <div className="space-y-4">
            {analytics.topZones?.map((zone, index) => (
              <div key={zone.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium">{zone.name}</p>
                    <p className="text-sm text-gray-500">{zone.reports} reports</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold">{zone.growth}%</p>
                  <p className="text-sm text-gray-500">growth</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Issue Types */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-bold mb-4">Issue Type Distribution</h3>
          <div className="space-y-4">
            {analytics.issueTypes?.map((type, index) => (
              <div key={type.id} className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">{type.name}</span>
                  <span className="text-gray-600">{type.count} ({type.percentage}%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full bg-blue-500"
                    style={{ width: `${type.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Response Times */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-bold mb-4">Response Time Analysis</h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Average</span>
                <span className="font-bold">{analytics.avgResponseTime}h</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="h-2 rounded-full bg-green-500"
                  style={{ width: `${Math.min(analytics.avgResponseTime * 10, 100)}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Fastest</span>
                <span className="font-bold text-green-600">{analytics.fastestResponseTime}h</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="h-2 rounded-full bg-blue-500"
                  style={{ width: `${Math.min(analytics.fastestResponseTime * 20, 100)}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Slowest</span>
                <span className="font-bold text-red-600">{analytics.slowestResponseTime}h</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="h-2 rounded-full bg-red-500"
                  style={{ width: `${Math.min(analytics.slowestResponseTime * 5, 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Analytics Dashboard</h1>
          <p className="text-gray-600">Comprehensive insights and performance metrics</p>
        </div>
        <div className="flex items-center space-x-4">
          <button
            onClick={fetchAnalytics}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <RefreshCw size={20} />
            <span>Refresh</span>
          </button>
          <button
            onClick={exportAnalytics}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Download size={20} />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Time Range Selector */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h3 className="text-lg font-bold">Time Period</h3>
            <p className="text-gray-600">Select time range for analysis</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex bg-gray-100 p-1 rounded-lg">
              {timeRangeOptions.map(option => (
                <button
                  key={option.value}
                  onClick={() => setTimeRange(option.value)}
                  className={`px-4 py-2 rounded-md ${
                    timeRange === option.value
                      ? 'bg-white shadow-sm'
                      : 'hover:bg-gray-200'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <div className="flex items-center space-x-2">
              <Calendar size={20} />
              <input
                type="date"
                className="px-4 py-2 border border-gray-300 rounded-lg"
              />
              <span>to</span>
              <input
                type="date"
                className="px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white rounded-xl p-6 animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
              <div className="h-8 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/3"></div>
            </div>
          ))
        ) : (
          renderMetricCards()
        )}
      </div>

      {/* Main Chart */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6">
          <div>
            <h3 className="text-lg font-bold">Performance Trends</h3>
            <p className="text-gray-600">Track key metrics over time</p>
          </div>
          <div className="flex items-center space-x-4 mt-4 lg:mt-0">
            <div className="flex bg-gray-100 p-1 rounded-lg">
              {metricOptions.map(option => (
                <button
                  key={option.value}
                  onClick={() => setSelectedMetric(option.value)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md ${
                    selectedMetric === option.value
                      ? 'bg-white shadow-sm'
                      : 'hover:bg-gray-200'
                  }`}
                >
                  {option.icon}
                  <span>{option.label}</span>
                </button>
              ))}
            </div>
            <div className="flex bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setChartType('line')}
                className={`px-4 py-2 rounded-md ${
                  chartType === 'line' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'
                }`}
              >
                Line
              </button>
              <button
                onClick={() => setChartType('bar')}
                className={`px-4 py-2 rounded-md ${
                  chartType === 'bar' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'
                }`}
              >
                Bar
              </button>
              <button
                onClick={() => setChartType('area')}
                className={`px-4 py-2 rounded-md ${
                  chartType === 'area' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'
                }`}
              >
                Area
              </button>
            </div>
          </div>
        </div>

        <div className="h-96 bg-gray-50 rounded-lg flex items-center justify-center">
          {/* Chart visualization would go here */}
          <div className="text-center">
            <BarChart3 size={64} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600">Interactive chart for {selectedMetric}</p>
            <p className="text-sm text-gray-500 mt-2">Showing {timeRange} data in {chartType} chart</p>
          </div>
        </div>
      </div>

      {/* Heatmap */}
      {renderHeatmap()}

      {/* Top Metrics */}
      {renderTopMetrics()}

      {/* Additional Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold">User Engagement</h3>
              <p className="text-gray-600">Activity patterns and participation</p>
            </div>
            <Users className="text-gray-400" size={24} />
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Daily Active Users</span>
              <span className="font-bold">{analytics?.dailyActiveUsers || 0}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Avg Session Duration</span>
              <span className="font-bold">{analytics?.avgSessionDuration || 0}m</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Report Completion Rate</span>
              <span className="font-bold">{analytics?.reportCompletionRate || 0}%</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold">System Performance</h3>
              <p className="text-gray-600">Technical metrics and uptime</p>
            </div>
            <TrendingUp className="text-gray-400" size={24} />
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">API Response Time</span>
              <span className="font-bold">{analytics?.apiResponseTime || 0}ms</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">System Uptime</span>
              <span className="font-bold text-green-600">{analytics?.systemUptime || 0}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Error Rate</span>
              <span className="font-bold text-red-600">{analytics?.errorRate || 0}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;