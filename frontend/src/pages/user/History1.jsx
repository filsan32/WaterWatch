// src/pages/History1.jsx
import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const History1 = () => {
  const [activeTab, setActiveTab] = useState('issues');
  const [reportedIssues, setReportedIssues] = useState([]);
  const [paymentHistory, setPaymentHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  };

  // Fetch user's reported issues
  const fetchReportedIssues = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/issues', {
        headers: getAuthHeaders()
      });
      
      if (response.status === 401) {
        toast.error('Please login again');
        return [];
      }
      
      const data = await response.json();
      const issues = data.data || data || [];
      
      // Format issues for display
      return issues.map(issue => ({
        id: issue._id,
        type: issue.issueType || issue.title,
        location: issue.location || 'Not specified',
        date: new Date(issue.createdAt).toLocaleDateString(),
        status: issue.status,
        description: issue.description,
        technician: issue.assignedTechnician?.name || 'Not assigned',
        resolutionTime: issue.status === 'resolved' ? 'Completed' : 'Pending',
        adminResponse: issue.adminResponse
      }));
    } catch (error) {
      console.error('Error fetching issues:', error);
      return [];
    }
  };

  // Fetch user's payment history
  const fetchPaymentHistory = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/bills/payments/history', {
        headers: getAuthHeaders()
      });
      
      if (response.status === 401) {
        toast.error('Please login again');
        return [];
      }
      
      const data = await response.json();
      const payments = data.data || data || [];
      
      // Format payments for display
      return payments.map(payment => ({
        id: payment._id,
        amount: payment.amount,
        date: new Date(payment.createdAt || payment.paidAt).toLocaleDateString(),
        method: payment.method || 'M-Pesa',
        status: payment.status,
        reference: payment.transactionId || payment.checkoutRequestID || 'N/A'
      }));
    } catch (error) {
      console.error('Error fetching payments:', error);
      return [];
    }
  };

  // Load all data
  const loadData = async () => {
    setLoading(true);
    try {
      const [issues, payments] = await Promise.all([
        fetchReportedIssues(),
        fetchPaymentHistory()
      ]);
      
      setReportedIssues(issues);
      setPaymentHistory(payments);
    } catch (error) {
      console.error('Error loading history:', error);
      toast.error('Failed to load history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const getStatusColor = (status) => {
    const s = status?.toLowerCase();
    switch (s) {
      case 'resolved':
      case 'completed':
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
      case 'approved':
        return 'bg-yellow-100 text-yellow-800';
      case 'pending':
        return 'bg-blue-100 text-blue-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusDisplay = (status) => {
    const s = status?.toLowerCase();
    switch (s) {
      case 'in-progress': return 'In Progress';
      case 'approved': return 'Approved';
      default: return status || 'Pending';
    }
  };

  const renderIssues = () => (
    <div className="space-y-4">
      {reportedIssues.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <i className="fas fa-clipboard-list text-4xl text-gray-400 mb-3"></i>
          <p className="text-gray-500">No issues reported yet</p>
          <button 
            onClick={() => window.location.href = '/dashboard/report-issue'}
            className="mt-3 text-blue-600 hover:text-blue-700"
          >
            Report an Issue →
          </button>
        </div>
      ) : (
        reportedIssues.map(issue => (
          <div key={issue.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800">{issue.type}</h3>
                <p className="text-gray-600">{issue.location}</p>
                <p className="text-sm text-gray-500 mt-1">{issue.description}</p>
                
                {/* Admin Response */}
                {issue.adminResponse && (
                  <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm font-medium text-blue-800">Admin Response:</p>
                    <p className="text-sm text-blue-700">{issue.adminResponse}</p>
                  </div>
                )}
                
                <div className="flex flex-wrap items-center gap-4 mt-3 text-sm">
                  <span className="text-gray-500">
                    <i className="fas fa-calendar mr-1"></i>
                    {issue.date}
                  </span>
                  {issue.technician !== 'Not assigned' && (
                    <span className="text-gray-500">
                      <i className="fas fa-user mr-1"></i>
                      {issue.technician}
                    </span>
                  )}
                  <span className="text-gray-500">
                    <i className="fas fa-clock mr-1"></i>
                    {issue.resolutionTime}
                  </span>
                </div>
              </div>
              <span className={`ml-4 px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(issue.status)}`}>
                {getStatusDisplay(issue.status)}
              </span>
            </div>
          </div>
        ))
      )}
    </div>
  );

  const renderPayments = () => (
    <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
      {paymentHistory.length === 0 ? (
        <div className="text-center py-12 bg-gray-50">
          <i className="fas fa-receipt text-4xl text-gray-400 mb-3"></i>
          <p className="text-gray-500">No payment history found</p>
          <button 
            onClick={() => window.location.href = '/dashboard/bills'}
            className="mt-3 text-blue-600 hover:text-blue-700"
          >
            Make a Payment →
          </button>
        </div>
      ) : (
        <table className="min-w-full divide-y divide-gray-300">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Method</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reference</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paymentHistory.map(payment => (
              <tr key={payment.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.date}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  KES {payment.amount?.toLocaleString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.method}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">
                  {payment.reference}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(payment.status)}`}>
                    {payment.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading history...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-800">History & Records</h1>
          <p className="text-gray-600">Track your water service activities and transactions</p>
        </div>

        {/* Tabs */}
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex space-x-4">
            <button
              onClick={() => setActiveTab('issues')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'issues'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Reported Issues
              <span className="ml-2 bg-white bg-opacity-20 px-2 py-1 rounded-full text-xs">
                {reportedIssues.length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('payments')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === 'payments'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Payment History
              <span className="ml-2 bg-white bg-opacity-20 px-2 py-1 rounded-full text-xs">
                {paymentHistory.length}
              </span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === 'issues' && renderIssues()}
          {activeTab === 'payments' && renderPayments()}
        </div>
      </div>
    </div>
  );
};

export default History1;