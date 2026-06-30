// src/pages/user/IssueDetails.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const IssueDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [issue, setIssue] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchIssue = async () => {
      setIsLoading(true);
      setError(null);
      
      const token = localStorage.getItem('token');
      
      console.log('=== FETCHING ISSUE DETAILS ===');
      console.log('Issue ID:', id);
      console.log('Token exists:', !!token);
      
      if (!token) {
        console.log('No token found');
        toast.error('Please login first');
        navigate('/login');
        return;
      }
      
      try {
        // Try the correct endpoint based on your backend
        const endpoint = `http://localhost:5000/api/issues/${id}`;
        console.log('Fetching from:', endpoint);
        
        const response = await fetch(endpoint, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        
        console.log('Response status:', response.status);
        console.log('Response status text:', response.statusText);
        
        if (response.status === 401) {
          console.log('Unauthorized - token invalid');
          toast.error('Session expired. Please login again.');
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          navigate('/login');
          return;
        }
        
        if (response.status === 403) {
          console.log('Forbidden - not your issue');
          setError('You do not have permission to view this issue');
          toast.error('Access denied');
          return;
        }
        
        if (response.status === 404) {
          console.log('Issue not found');
          setError('Issue not found');
          toast.error('Issue not found');
          return;
        }
        
        if (!response.ok) {
          console.log('Unknown error:', response.status);
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Response data:', data);
        
        // Extract the issue from the response
        const issueData = data.data || data;
        
        if (issueData) {
  console.log('Setting issue:', issueData);
  setIssue(issueData);
} else {
  console.log('Issue data is empty');
  setError('No issue data received');
}
        
      } catch (err) {
        console.error('Fetch error:', err);
        setError(err.message || 'Failed to load issue details');
        toast.error('Failed to load issue details');
      } finally {
        setIsLoading(false);
      }
    };
    
    if (id) {
      fetchIssue();
    } else {
      console.log('No issue ID provided');
      setIsLoading(false);
      setError('No issue ID provided');
    }
  }, [id, navigate]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'approved': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-green-100 text-green-800';
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading issue details...</p>
        </div>
      </div>
    );
  }

  if (error || !issue) {
    return (
      <div className="text-center py-12">
        <i className="fas fa-exclamation-triangle text-4xl text-red-500 mb-4"></i>
        <h3 className="text-lg font-medium text-gray-900">Issue not found</h3>
        <p className="text-gray-500 mt-2">{error || 'The issue you are looking for does not exist.'}</p>
        <button 
          onClick={() => navigate('/dashboard')}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-white">Issue Details</h1>
            <button 
              onClick={() => navigate('/dashboard')}
              className="text-white hover:text-blue-200"
            >
              <i className="fas fa-times text-xl"></i>
            </button>
          </div>
          <p className="text-blue-100 mt-1">Tracking ID: {issue._id?.slice(-8)}</p>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Status Badges */}
          <div className="flex space-x-3 mb-6">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(issue.status)}`}>
              {issue.status?.toUpperCase() || 'PENDING'}
            </span>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(issue.priority)}`}>
              {issue.priority?.toUpperCase() || 'MEDIUM'} PRIORITY
            </span>
          </div>

          {/* Issue Information */}
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-gray-500">Issue Type</h3>
              <p className="text-lg font-semibold text-gray-900">{issue.issueType || 'Not specified'}</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500">Description</h3>
              <p className="text-gray-700">{issue.description || 'No description provided'}</p>
            </div>

            {issue.location && (
              <div>
                <h3 className="text-sm font-medium text-gray-500">Location</h3>
                <p className="text-gray-700">{issue.location}</p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-medium text-gray-500">Reported On</h3>
                <p className="text-gray-700">{issue.createdAt ? new Date(issue.createdAt).toLocaleString() : 'N/A'}</p>
              </div>
              {issue.updatedAt && issue.updatedAt !== issue.createdAt && (
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Last Updated</h3>
                  <p className="text-gray-700">{new Date(issue.updatedAt).toLocaleString()}</p>
                </div>
              )}
            </div>

            {/* Admin Response */}
            {(issue.adminResponse || issue.technicianNotes) && (
              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="text-sm font-medium text-blue-800 mb-2">
                  <i className="fas fa-comment-dots mr-2"></i>
                  Admin Response
                </h3>
                <p className="text-blue-700">{issue.adminResponse || issue.technicianNotes}</p>
              </div>
            )}

            {/* Photos */}
            {issue.photos && issue.photos.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-2">Attached Photos</h3>
                <div className="flex flex-wrap gap-2">
                  {issue.photos.map((photo, index) => {
                    let imageUrl = photo.url || photo;
                    if (imageUrl && !imageUrl.startsWith('http') && !imageUrl.startsWith('data:')) {
                      imageUrl = `http://localhost:5000${imageUrl.startsWith('/') ? imageUrl : '/' + imageUrl}`;
                    }
                    return (
                      <img
                        key={index}
                        src={imageUrl}
                        alt={`Issue ${index + 1}`}
                        className="h-32 w-32 object-cover rounded-lg cursor-pointer hover:opacity-75"
                        onError={(e) => {
                          console.error('Image failed to load:', imageUrl);
                          e.target.style.display = 'none';
                        }}
                        onClick={() => window.open(imageUrl, '_blank')}
                      />
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex justify-end space-x-3 pt-6 border-t">
            <button
              onClick={() => navigate('/dashboard')}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Back to Dashboard
            </button>
            <button
              onClick={() => navigate('/dashboard/report-issue')}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Report New Issue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IssueDetails;