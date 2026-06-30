// src/pages/admin/VolunteerSubmissions.jsx
import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const VolunteerSubmissions = () => {
  const [submissions, setSubmissions] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // Load volunteer/partner submissions from localStorage
    const allSubmissions = JSON.parse(localStorage.getItem('supportSubmissions') || '[]');
    // Filter only volunteer and partner submissions (exclude donations)
    const filteredSubmissions = allSubmissions.filter(s => s.type === 'volunteer' || s.type === 'partner');
    setSubmissions(filteredSubmissions.sort((a, b) => b.id - a.id));
  }, []);

  const updateStatus = (id, newStatus) => {
    const updated = submissions.map(s => 
      s.id === id ? { ...s, status: newStatus } : s
    );
    setSubmissions(updated);
    
    // Also update in localStorage
    const allSubmissions = JSON.parse(localStorage.getItem('supportSubmissions') || '[]');
    const updatedAll = allSubmissions.map(s => 
      s.id === id ? { ...s, status: newStatus } : s
    );
    localStorage.setItem('supportSubmissions', JSON.stringify(updatedAll));
    
    toast.success(`Status updated to ${newStatus}`);
  };

  const deleteSubmission = (id) => {
    if (window.confirm('Are you sure you want to delete this submission?')) {
      const filtered = submissions.filter(s => s.id !== id);
      setSubmissions(filtered);
      
      const allSubmissions = JSON.parse(localStorage.getItem('supportSubmissions') || '[]');
      const filteredAll = allSubmissions.filter(s => s.id !== id);
      localStorage.setItem('supportSubmissions', JSON.stringify(filteredAll));
      
      toast.success('Submission deleted');
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      contacted: 'bg-blue-100 text-blue-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getTypeBadge = (type) => {
    return type === 'volunteer' 
      ? 'bg-purple-100 text-purple-800'
      : 'bg-orange-100 text-orange-800';
  };

  const filteredSubmissions = filter === 'all' 
    ? submissions 
    : submissions.filter(s => s.type === filter);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h1 className="text-2xl font-bold text-gray-800">Volunteer & Partner Submissions</h1>
        <p className="text-gray-600">Manage volunteer applications and partnership requests</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex space-x-3">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All ({submissions.length})
          </button>
          <button
            onClick={() => setFilter('volunteer')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'volunteer' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Volunteer ({submissions.filter(s => s.type === 'volunteer').length})
          </button>
          <button
            onClick={() => setFilter('partner')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'partner' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Partner ({submissions.filter(s => s.type === 'partner').length})
          </button>
        </div>
      </div>

      {/* Submissions List */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {filteredSubmissions.length === 0 ? (
          <div className="text-center py-12">
            <i className="fas fa-users text-4xl text-gray-300 mb-4"></i>
            <p className="text-gray-500">No volunteer or partner submissions yet</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {filteredSubmissions.map((submission) => (
              <div key={submission.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <h3 className="font-semibold text-lg text-gray-900">{submission.name}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full capitalize ${getTypeBadge(submission.type)}`}>
                        {submission.type}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full ${getStatusBadge(submission.status)}`}>
                        {submission.status || 'pending'}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-1">
                      <i className="fas fa-envelope mr-2 text-gray-400"></i>
                      {submission.email}
                    </p>
                    
                    {submission.phone && (
                      <p className="text-gray-600 text-sm mb-1">
                        <i className="fas fa-phone mr-2 text-gray-400"></i>
                        {submission.phone}
                      </p>
                    )}
                    
                    {submission.organization && (
                      <p className="text-gray-600 text-sm mb-2">
                        <i className="fas fa-building mr-2 text-gray-400"></i>
                        {submission.organization}
                      </p>
                    )}
                    
                    <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm font-medium text-gray-700 mb-1">Message:</p>
                      <p className="text-gray-600 text-sm">{submission.message}</p>
                    </div>
                    
                    <p className="text-xs text-gray-400 mt-3">
                      Submitted: {new Date(submission.submittedAt).toLocaleString()}
                    </p>
                  </div>
                  
                  <div className="flex flex-col gap-2 ml-4">
                    <select
                      value={submission.status || 'pending'}
                      onChange={(e) => updateStatus(submission.id, e.target.value)}
                      className="text-sm px-3 py-1 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="pending">Pending</option>
                      <option value="contacted">Contacted</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                    </select>
                    
                    <button
                      onClick={() => deleteSubmission(submission.id)}
                      className="text-sm px-3 py-1 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                    >
                      <i className="fas fa-trash mr-1"></i>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-purple-50 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-purple-600">{submissions.filter(s => s.type === 'volunteer').length}</p>
          <p className="text-sm text-purple-700">Total Volunteers</p>
        </div>
        <div className="bg-orange-50 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-orange-600">{submissions.filter(s => s.type === 'partner').length}</p>
          <p className="text-sm text-orange-700">Total Partners</p>
        </div>
        <div className="bg-green-50 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-green-600">{submissions.filter(s => s.status === 'approved').length}</p>
          <p className="text-sm text-green-700">Approved</p>
        </div>
      </div>
    </div>
  );
};

export default VolunteerSubmissions;