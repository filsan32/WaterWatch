import React, { useState, useEffect } from 'react';
import { FaMoneyBillWave, FaHistory, FaCheckCircle } from 'react-icons/fa';
import api from '../../utils/api';
import axios from 'axios';
 const API_BASE_URL = 'http://localhost:5000';

const AdminBilling = () => {
  const [bills, setBills] = useState([]);
  const [transactions, setTransactions] = useState([]); // Added missing state
  const [summary, setSummary] = useState({ collected: 0, pending: 0 });
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const loadAllData = async () => {
    setLoading(true);
    await Promise.all([fetchAdminBills(), fetchMpesaTransactions()]);
    setLoading(false);

    // Auto-refresh transactions every 5 seconds
    const interval = setInterval(fetchMpesaTransactions, 5000);
    return () => clearInterval(interval);
  };
  loadAllData();
}, []);




const fetchAdminBills = async () => {
    try {
      const headers = getAuthHeader();
      if (!headers) return;

      const res = await axios.get(`${API_BASE_URL}/api/admin/billing/all-bills`, { headers });
      setBills(res.data?.data?.bills || []);
      setSummary(res.data?.data?.summary || { collected: 0, pending: 0 });
    } catch (err) {
      console.error("Error fetching admin bills:", err.response?.data?.message || err.message);
    }
  };

  const fetchMpesaTransactions = async () => {
    try {
      const headers = getAuthHeader();
      if (!headers) {
        console.error("No valid token found in storage. Ensure you are logged in.");
        return;
      }

      const res = await axios.get(`${API_BASE_URL}/api/mpesa/admin/history`, { headers });
      
      if (res.data?.data) {
        setTransactions(res.data.data);
      }
    } catch (err) {
      console.error("M-Pesa Fetch Error:", err.response?.data?.message || err.message);
    }
  };

  if (loading) return <div className="p-10 text-center font-bold">Loading Financial Data...</div>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Revenue & M-Pesa Logs</h1>
        <button onClick={() => window.location.reload()} className="bg-blue-600 text-white px-4 py-2 rounded text-sm">
          Refresh Data
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
          <p className="text-gray-500 text-sm uppercase">Total Revenue (Paid)</p>
          <p className="text-2xl font-bold text-green-600">KES {summary.collected.toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-yellow-500">
          <p className="text-gray-500 text-sm uppercase">Unpaid Arrears</p>
          <p className="text-2xl font-bold text-yellow-600">KES {summary.pending.toLocaleString()}</p>
        </div>
      </div>

      {/* M-Pesa Settlement Logs Section */}
      <div className="mb-8 bg-white rounded-xl shadow-md overflow-hidden border border-blue-100">
        <div className="bg-blue-600 p-4 flex items-center text-white">
          <FaHistory className="mr-2" />
          <h2 className="font-semibold">Recent M-Pesa Transactions</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="p-4">Customer</th>
                <th className="p-4">Receipt</th>
                <th className="p-4">Phone</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.length > 0 ? transactions.map(tx => (
                <tr key={tx._id} className="border-b text-sm">
                  <td className="p-4 font-medium">{tx.user?.fullName || 'N/A'}</td>
                  <td className="p-4 font-mono text-blue-600">{tx.mpesaReceiptNumber || 'PENDING'}</td>
                  <td className="p-4">{tx.phoneNumber}</td>
                  <td className="p-4 font-bold text-green-600">KES {tx.amount}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${tx.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-gray-100'}`}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              )) : <tr><td colSpan="5" className="p-4 text-center text-gray-400">No M-Pesa records found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {/* General Bills Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
        <div className="bg-gray-800 p-4 text-white">
          <h2 className="font-semibold">All Invoices</h2>
        </div>
        <table className="w-full text-left">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="p-4">User / Account</th>
              <th className="p-4">Bill No.</th>
              <th className="p-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {bills.length > 0 ? bills.map(bill => (
              <tr key={bill._id} className="border-b hover:bg-gray-50">
                <td className="p-4 text-sm">
                  <div className="font-medium">{bill.user?.fullName}</div>
                  <div className="text-xs text-gray-400">{bill.accountNumber}</div>
                </td>
                <td className="p-4 font-mono text-xs">{bill.billNumber}</td>
                <td className="p-4 text-center">
                  <span className={`px-2 py-1 rounded-full text-xs ${bill.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {bill.status.toUpperCase()}
                  </span>
                </td>
              </tr>
            )) : <tr><td colSpan="3" className="p-4 text-center">No bills available.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminBilling;