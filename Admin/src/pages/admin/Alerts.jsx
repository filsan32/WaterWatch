import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Send, 
  Edit, 
  Trash2, 
  Eye, 
  Filter,
  Calendar,
  Users,
  MapPin,
  Clock,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-hot-toast';

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [filteredAlerts, setFilteredAlerts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [isCreating, setIsCreating] = useState(false);
  const [newAlert, setNewAlert] = useState({
    title: '',
    message: '',
    type: 'info',
    priority: 'medium',
    target: 'all',
    expiresAt: ''
  });
  const [loading, setLoading] = useState(true);

  const alertTypes = [
    { value: 'info', label: 'Information', color: 'bg-blue-500', icon: 'ℹ️' },
    { value: 'warning', label: 'Warning', color: 'bg-yellow-500', icon: '⚠️' },
    { value: 'danger', label: 'Danger', color: 'bg-red-500', icon: '🚨' },
    { value: 'success', label: 'Success', color: 'bg-green-500', icon: '✅' },
    { value: 'maintenance', label: 'Maintenance', color: 'bg-purple-500', icon: '🔧' },
  ];

  const targetOptions = [
    { value: 'all', label: 'All Users', icon: <Users size={16} /> },
    { value: 'zone_a', label: 'Zone A', icon: <MapPin size={16} /> },
    { value: 'zone_b', label: 'Zone B', icon: <MapPin size={16} /> },
    { value: 'zone_c', label: 'Zone C', icon: <MapPin size={16} /> },
    { value: 'admins', label: 'Admins Only', icon: <Users size={16} /> },
  ];

  useEffect(() => {
    fetchAlerts();
  }, []);

  useEffect(() => {
    filterAlerts();
  }, [searchTerm, selectedStatus, selectedType, alerts]);

  const fetchAlerts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/admin/alerts');
      setAlerts(response.data);
      setFilteredAlerts(response.data);
    } catch (error) {
      toast.error('Failed to fetch alerts');
    } finally {
      setLoading(false);
    }
  };

  const filterAlerts = () => {
    let filtered = alerts;

    if (searchTerm) {
      filtered = filtered.filter(alert =>
        alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alert.message.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedStatus !== 'all') {
      filtered = filtered.filter(alert => alert.status === selectedStatus);
    }

    if (selectedType !== 'all') {
      filtered = filtered.filter(alert => alert.type === selectedType);
    }

    setFilteredAlerts(filtered);
  };

  const createAlert = async () => {
    try {
      const response = await axios.post('/api/admin/alerts', newAlert);
      setAlerts(prev => [response.data, ...prev]);
      setIsCreating(false);
      setNewAlert({
        title: '',
        message: '',
        type: 'info',
        priority: 'medium',
        target: 'all',
        expiresAt: ''
      });
      toast.success('Alert created successfully');
    } catch (error) {
      toast.error('Failed to create alert');
    }
  };

  const updateAlert = async (alertId, updates) => {
    try {
      await axios.patch(`/api/admin/alerts/${alertId}`, updates);
      setAlerts(prev => prev.map(alert =>
        alert.id === alertId ? { ...alert, ...updates } : alert
      ));
      toast.success('Alert updated successfully');
    } catch (error) {
      toast.error('Failed to update alert');
    }
  };

  const deleteAlert = async (alertId) => {
    if (!window.confirm('Are you sure you want to delete this alert?')) return;

    try {
      await axios.delete(`/api/admin/alerts/${alertId}`);
      setAlerts(prev => prev.filter(alert => alert.id !== alertId));
      toast.success('Alert deleted successfully');
    } catch (error) {
      toast.error('Failed to delete alert');
    }
  };

  const sendTestAlert = async (alertId) => {
    try {
      await axios.post(`/api/admin/alerts/${alertId}/test`);
      toast.success('Test alert sent successfully');
    } catch (error) {
      toast.error('Failed to send test alert');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Alerts Management</h1>
          <p className="text-gray-600">Send notifications and alerts to users</p>
        </div>
        <button
          onClick={() => setIsCreating(true)}
          className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Bell size={20} />
          <span>Create Alert</span>
        </button>
      </div>

      {/* Create Alert Modal */}
      {isCreating && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Create New Alert</h2>
                <button
                  onClick={() => setIsCreating(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                {/* Alert Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Alert Type
                  </label>
                  <div className="grid grid-cols-5 gap-3">
                    {alertTypes.map(type => (
                      <button
                        key={type.value}
                        type="button"
                        onClick={() => setNewAlert(prev => ({ ...prev, type: type.value }))}
                        className={`p-4 rounded-lg border-2 ${
                          newAlert.type === type.value
                            ? `${type.color.replace('bg-', 'border-')} ${type.color} text-white`
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="text-2xl mb-2">{type.icon}</div>
                        <div className="text-sm font-medium">{type.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Title & Message */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Title *
                    </label>
                    <input
                      type="text"
                      value={newAlert.title}
                      onChange={(e) => setNewAlert(prev => ({ ...prev, title: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                      placeholder="Alert title"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Priority
                    </label>
                    <select
                      value={newAlert.priority}
                      onChange={(e) => setNewAlert(prev => ({ ...prev, priority: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="critical">Critical</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    value={newAlert.message}
                    onChange={(e) => setNewAlert(prev => ({ ...prev, message: e.target.value }))}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                    placeholder="Alert message content..."
                  />
                </div>

                {/* Target & Expiry */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Target Audience
                    </label>
                    <select
                      value={newAlert.target}
                      onChange={(e) => setNewAlert(prev => ({ ...prev, target: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                    >
                      {targetOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Expiry Date (Optional)
                    </label>
                    <input
                      type="datetime-local"
                      value={newAlert.expiresAt}
                      onChange={(e) => setNewAlert(prev => ({ ...prev, expiresAt: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                  <button
                    onClick={() => setIsCreating(false)}
                    className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={createAlert}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Create & Send Alert
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search alerts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg"
            />
          </div>
          <div className="flex items-center space-x-4">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg"
            >
              <option value="all">All Types</option>
              {alertTypes.map(type => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="sent">Sent</option>
              <option value="draft">Draft</option>
              <option value="expired">Expired</option>
            </select>
            <button className="flex items-center space-x-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter size={20} />
              <span>More Filters</span>
            </button>
          </div>
        </div>
      </div>

      {/* Alerts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm p-6 animate-pulse">
              <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))
        ) : filteredAlerts.length > 0 ? (
          filteredAlerts.map(alert => {
            const typeConfig = alertTypes.find(t => t.value === alert.type);
            return (
              <div key={alert.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                <div className={`${typeConfig.color} p-4 text-white`}>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{typeConfig.icon}</span>
                      <div>
                        <h3 className="font-bold">{alert.title}</h3>
                        <p className="text-white/80 text-sm">{alert.target}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      alert.status === 'active' ? 'bg-green-500' :
                      alert.status === 'sent' ? 'bg-blue-500' :
                      alert.status === 'draft' ? 'bg-yellow-500' : 'bg-gray-500'
                    }`}>
                      {alert.status}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-gray-600 mb-6">{alert.message}</p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-sm text-gray-500">
                      <Users size={16} className="mr-2" />
                      <span>Sent to: {alert.recipients} users</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Clock size={16} className="mr-2" />
                      <span>Created: {new Date(alert.createdAt).toLocaleString()}</span>
                    </div>
                    {alert.expiresAt && (
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar size={16} className="mr-2" />
                        <span>Expires: {new Date(alert.expiresAt).toLocaleString()}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => sendTestAlert(alert.id)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                        title="Send Test"
                      >
                        <Send size={18} />
                      </button>
                      <button
                        onClick={() => updateAlert(alert.id, { status: 'active' })}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
                        title="Activate"
                      >
                        <CheckCircle size={18} />
                      </button>
                      <button
                        onClick={() => updateAlert(alert.id, { 
                          title: prompt('New title:', alert.title),
                          message: prompt('New message:', alert.message)
                        })}
                        className="p-2 text-yellow-600 hover:bg-yellow-50 rounded-lg"
                        title="Edit"
                      >
                        <Edit size={18} />
                      </button>
                    </div>
                    <button
                      onClick={() => deleteAlert(alert.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full text-center py-12">
            <Bell size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-semibold">No alerts found</h3>
            <p className="text-gray-600">Create your first alert to notify users</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Alerts;