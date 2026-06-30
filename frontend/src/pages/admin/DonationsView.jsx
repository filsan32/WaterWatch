// src/pages/admin/DonationsView.jsx
import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const DonationsView = () => {
  const [donations, setDonations] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [activeTab, setActiveTab] = useState('donations');

  useEffect(() => {
    // Load donations from localStorage
    const savedDonations = JSON.parse(localStorage.getItem('donations') || '[]');
    const savedSubmissions = JSON.parse(localStorage.getItem('supportSubmissions') || '[]');
    
    setDonations(savedDonations.sort((a, b) => b.id - a.id));
    setSubmissions(savedSubmissions.sort((a, b) => b.id - a.id));
  }, []);

  const updateStatus = (id, type, newStatus) => {
    if (type === 'donation') {
      const updated = donations.map(d => 
        d.id === id ? { ...d, status: newStatus } : d
      );
      setDonations(updated);
      localStorage.setItem('donations', JSON.stringify(updated));
    } else {
      const updated = submissions.map(s => 
        s.id === id ? { ...s, status: newStatus } : s
      );
      setSubmissions(updated);
      localStorage.setItem('supportSubmissions', JSON.stringify(updated));
    }
    toast.success(`Status updated to ${newStatus}`);
  };

  const deleteItem = (id, type) => {
    if (window.confirm('Are you sure you want to delete this?')) {
      if (type === 'donation') {
        const filtered = donations.filter(d => d.id !== id);
        setDonations(filtered);
        localStorage.setItem('donations', JSON.stringify(filtered));
      } else {
        const filtered = submissions.filter(s => s.id !== id);
        setSubmissions(filtered);
        localStorage.setItem('supportSubmissions', JSON.stringify(filtered));
      }
      toast.success('Deleted successfully');
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      pledged: 'bg-yellow-100 text-yellow-800',
      contacted: 'bg-blue-100 text-blue-800',
      completed: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h1 className="text-2xl font-bold text-gray-800">Support & Donations</h1>
        <p className="text-gray-600">View and manage donation pledges and support requests</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm">
        <div className="border-b border-gray-200">
          <div className="flex space-x-4 px-6">
            <button
              onClick={() => setActiveTab('donations')}
              className={`py-4 px-2 font-medium transition-colors ${
                activeTab === 'donations'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Donation Pledges ({donations.length})
            </button>
            <button
              onClick={() => setActiveTab('submissions')}
              className={`py-4 px-2 font-medium transition-colors ${
                activeTab === 'submissions'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Support Requests ({submissions.length})
            </button>
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'donations' && (
            <>
              {donations.length === 0 ? (
                <div className="text-center py-12">
                  <i className="fas fa-donate text-4xl text-gray-300 mb-4"></i>
                  <p className="text-gray-500">No donation pledges yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {donations.map((donation) => (
                    <div key={donation.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-lg">{donation.name}</h3>
                          <p className="text-gray-600">{donation.email}</p>
                          <p className="text-gray-600">{donation.phone || 'No phone'}</p>
                          <p className="text-2xl font-bold text-green-600 mt-2">${donation.amount}</p>
                          {donation.message && (
                            <p className="text-gray-500 mt-2 italic">"{donation.message}"</p>
                          )}
                          <p className="text-xs text-gray-400 mt-2">
                            Submitted: {new Date(donation.date || donation.submittedAt).toLocaleString()}
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <select
                            value={donation.status || 'pledged'}
                            onChange={(e) => updateStatus(donation.id, 'donation', e.target.value)}
                            className={`text-sm px-3 py-1 rounded-full border-0 font-medium ${getStatusBadge(donation.status)}`}
                          >
                            <option value="pledged">Pledged</option>
                            <option value="contacted">Contacted</option>
                            <option value="completed">Completed</option>
                          </select>
                          <button
                            onClick={() => deleteItem(donation.id, 'donation')}
                            className="text-red-600 hover:text-red-800 text-sm"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {activeTab === 'submissions' && (
            <>
              {submissions.length === 0 ? (
                <div className="text-center py-12">
                  <i className="fas fa-users text-4xl text-gray-300 mb-4"></i>
                  <p className="text-gray-500">No support requests yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {submissions.map((submission) => (
                    <div key={submission.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold text-lg">{submission.name}</h3>
                            <span className="text-xs bg-gray-100 px-2 py-1 rounded-full capitalize">
                              {submission.type}
                            </span>
                          </div>
                          <p className="text-gray-600">{submission.email}</p>
                          <p className="text-gray-600">{submission.phone || 'No phone'}</p>
                          {submission.organization && (
                            <p className="text-gray-600">Organization: {submission.organization}</p>
                          )}
                          <p className="text-gray-700 mt-2">{submission.message}</p>
                          <p className="text-xs text-gray-400 mt-2">
                            Submitted: {new Date(submission.submittedAt).toLocaleString()}
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <select
                            value={submission.status || 'pending'}
                            onChange={(e) => updateStatus(submission.id, 'submission', e.target.value)}
                            className={`text-sm px-3 py-1 rounded-full border-0 font-medium ${getStatusBadge(submission.status)}`}
                          >
                            <option value="pending">Pending</option>
                            <option value="contacted">Contacted</option>
                            <option value="approved">Approved</option>
                            <option value="rejected">Rejected</option>
                          </select>
                          <button
                            onClick={() => deleteItem(submission.id, 'submission')}
                            className="text-red-600 hover:text-red-800 text-sm"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default DonationsView;