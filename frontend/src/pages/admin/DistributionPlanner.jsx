// src/pages/admin/DistributionPlanner.jsx
import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const DistributionPlanner = () => {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(null);
  const [predictions, setPredictions] = useState([]);
  
  const [newSchedule, setNewSchedule] = useState({
    title: '',
    target: '',
    date: '',
    time: '',
    stations: [],
    assignedTanker: '',
    estimatedDuration: ''
  });

  const areas = ['Residential Area A', 'Residential Area B', 'Residential Area C', 'School Zone', 'Industrial Area', 'Central Market', 'Hospital Zone'];
  const tankers = ['TKR-001', 'TKR-002', 'TKR-003', 'TKR-004', 'TKR-005'];
  const allStations = ['Station 1', 'Station 2', 'Station 3', 'Station 4', 'Station 5'];

  // Get auth headers
  const getAuthHeaders = () => {
    const token = localStorage.getItem('adminToken') || localStorage.getItem('token');
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  };

  // Fetch all schedules
  const fetchSchedules = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/distribution/schedules', {
        headers: getAuthHeaders()
      });
      
      if (!response.ok) throw new Error('Failed to fetch schedules');
      
      const data = await response.json();
      setSchedules(data.data || []);
    } catch (error) {
      console.error('Error fetching schedules:', error);
      toast.error('Failed to load schedules');
    } finally {
      setLoading(false);
    }
  };

  // Fetch AI predictions
  const fetchPredictions = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/distribution/predictions', {
        headers: getAuthHeaders()
      });
      
      if (response.ok) {
        const data = await response.json();
        setPredictions(data.data || []);
      }
    } catch (error) {
      console.error('Error fetching predictions:', error);
      // Set default predictions if API fails
      setPredictions([
        { type: 'demand', message: 'High demand expected in Residential Area A tomorrow', severity: 'high' },
        { type: 'shortage', message: 'Station 2 may run out within 36 hours', severity: 'warning' }
      ]);
    }
  };

  useEffect(() => {
    fetchSchedules();
    fetchPredictions();
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchSchedules, 30000);
    return () => clearInterval(interval);
  }, []);

  // Create new schedule
  const createSchedule = async () => {
    if (!newSchedule.title || !newSchedule.target || !newSchedule.date) {
      toast.error('Please fill in required fields');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/distribution/schedules', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(newSchedule)
      });

      if (!response.ok) throw new Error('Failed to create schedule');

      toast.success('Schedule created successfully');
      setShowCreateModal(false);
      setNewSchedule({
        title: '',
        target: '',
        date: '',
        time: '',
        stations: [],
        assignedTanker: '',
        estimatedDuration: ''
      });
      fetchSchedules();
    } catch (error) {
      console.error('Error creating schedule:', error);
      toast.error('Failed to create schedule');
    }
  };

  // Update schedule status
  const updateStatus = async (scheduleId, newStatus) => {
    try {
      const response = await fetch(`http://localhost:5000/api/distribution/schedules/${scheduleId}/status`, {
        method: 'PATCH',
        headers: getAuthHeaders(),
        body: JSON.stringify({ status: newStatus })
      });

      if (!response.ok) throw new Error('Failed to update status');

      toast.success(`Status updated to ${newStatus}`);
      fetchSchedules();
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error('Failed to update status');
    }
  };

  // Send notifications to users
  const sendNotifications = async (scheduleId) => {
  try {
    const response = await fetch(
      `http://localhost:5000/api/distribution/schedules/${scheduleId}/notify`,
      {
        method: 'POST',
        headers: getAuthHeaders()
      }
    );

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.message || 'Failed to send notifications');
    }

    toast.success(data.message || `Notified ${data.notifiedCount || 0} users`);
    fetchSchedules();

  } catch (error) {
    console.error('Error sending notifications:', error);
    toast.error(error.message || 'Failed to send notifications');
  }
};
  // Delete schedule
  const deleteSchedule = async (scheduleId) => {
    if (!window.confirm('Are you sure you want to delete this schedule?')) return;

    try {
      const response = await fetch(`http://localhost:5000/api/distribution/schedules/${scheduleId}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });

      if (!response.ok) throw new Error('Failed to delete schedule');

      toast.success('Schedule deleted successfully');
      fetchSchedules();
    } catch (error) {
      console.error('Error deleting schedule:', error);
      toast.error('Failed to delete schedule');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'scheduled': return 'bg-yellow-100 text-yellow-800';
      case 'planned': return 'bg-purple-100 text-purple-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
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
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Water Distribution Planner</h1>
            <p className="text-gray-600">Schedule and manage water distribution activities</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            <i className="fas fa-calendar-plus mr-2"></i>
            New Schedule
          </button>
        </div>
      </div>

      {/* Distribution Schedules */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Distribution Schedules</h3>
        <div className="space-y-4">
          {schedules.length === 0 ? (
            <div className="text-center py-12">
              <i className="fas fa-calendar-alt text-4xl text-gray-300 mb-4"></i>
              <p className="text-gray-500">No distribution schedules yet. Create your first schedule!</p>
            </div>
          ) : (
            schedules.map((schedule) => (
              <div key={schedule._id} className="border border-gray-200 rounded-lg p-6 hover:border-blue-300 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800">{schedule.title}</h4>
                    <p className="text-gray-600">{schedule.target}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(schedule.status)}`}>
                      {schedule.status}
                    </span>
                    <button
                      onClick={() => sendNotifications(schedule._id)}
                      className={`p-1 rounded ${
                        schedule.notified 
                          ? 'bg-green-100 text-green-600' 
                          : 'bg-gray-100 text-gray-600 hover:bg-blue-100 hover:text-blue-600'
                      }`}
                      title={schedule.notified ? 'Notifications sent' : 'Send notifications'}
                    >
                      <i className="fas fa-bell text-sm"></i>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Date & Time</p>
                    <p className="text-gray-600">{new Date(schedule.date).toLocaleDateString()} at {schedule.time}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Stations</p>
                    <p className="text-gray-600">{schedule.stations?.join(', ') || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Tanker</p>
                    <p className="text-gray-600">{schedule.assignedTanker}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Duration</p>
                    <p className="text-gray-600">{schedule.estimatedDuration}</p>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex space-x-2">
                    <select
                      value={schedule.status}
                      onChange={(e) => updateStatus(schedule._id, e.target.value)}
                      className="text-sm border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="planned">Planned</option>
                      <option value="scheduled">Scheduled</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                    <button
                      onClick={() => deleteSchedule(schedule._id)}
                      className="px-3 py-1 bg-red-100 text-red-700 text-sm rounded hover:bg-red-200 font-medium"
                    >
                      Delete
                    </button>
                  </div>
                  <button
                    onClick={() => sendNotifications(schedule._id)}
                    className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded hover:bg-green-200 font-medium"
                  >
                    <i className="fas fa-paper-plane mr-1"></i>
                    Notify Users
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* AI Predictions */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">AI-Powered Distribution Predictions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {predictions.map((pred, idx) => (
            <div key={idx} className={`p-4 rounded-lg border ${
              pred.severity === 'high' ? 'bg-blue-50 border-blue-200' : 'bg-orange-50 border-orange-200'
            }`}>
              <div className="flex items-center space-x-3">
                <i className={`fas ${
                  pred.type === 'demand' ? 'fa-brain text-blue-600' : 'fa-exclamation-triangle text-orange-600'
                } text-2xl`}></i>
                <div>
                  <p className={`font-semibold ${
                    pred.type === 'demand' ? 'text-blue-800' : 'text-orange-800'
                  }`}>
                    {pred.type === 'demand' ? 'High Demand Prediction' : 'Shortage Alert'}
                  </p>
                  <p className={`text-sm ${
                    pred.type === 'demand' ? 'text-blue-700' : 'text-orange-700'
                  }`}>{pred.message}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Schedule Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">Create New Distribution Schedule</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Schedule Title *</label>
                <input
                  type="text"
                  placeholder="e.g., Weekly Residential Distribution"
                  value={newSchedule.title}
                  onChange={(e) => setNewSchedule({...newSchedule, title: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Target Area *</label>
                <select
                  value={newSchedule.target}
                  onChange={(e) => setNewSchedule({...newSchedule, target: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  <option value="">Select Target Area</option>
                  {areas.map(area => (
                    <option key={area} value={area}>{area}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date *</label>
                <input
                  type="date"
                  value={newSchedule.date}
                  onChange={(e) => setNewSchedule({...newSchedule, date: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Time *</label>
                <input
                  type="time"
                  value={newSchedule.time}
                  onChange={(e) => setNewSchedule({...newSchedule, time: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Stations</label>
                <select
                  multiple
                  value={newSchedule.stations}
                  onChange={(e) => setNewSchedule({
                    ...newSchedule, 
                    stations: Array.from(e.target.selectedOptions, option => option.value)
                  })}
                  className="w-full px-3 py-2 border rounded-lg h-32"
                >
                  {allStations.map(station => (
                    <option key={station} value={station}>{station}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Assigned Tanker *</label>
                <select
                  value={newSchedule.assignedTanker}
                  onChange={(e) => setNewSchedule({...newSchedule, assignedTanker: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg"
                >
                  <option value="">Select Tanker</option>
                  {tankers.map(tanker => (
                    <option key={tanker} value={tanker}>{tanker}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Estimated Duration *</label>
                <input
                  type="text"
                  placeholder="e.g., 4 hours"
                  value={newSchedule.estimatedDuration}
                  onChange={(e) => setNewSchedule({...newSchedule, estimatedDuration: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button onClick={() => setShowCreateModal(false)} className="px-4 py-2 border rounded-lg">Cancel</button>
              <button onClick={createSchedule} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Create Schedule</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DistributionPlanner;