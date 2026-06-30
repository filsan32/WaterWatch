// import React, { useState, useEffect } from 'react';
// import { Loader, PlayCircle } from 'lucide-react';
// import toast from 'react-hot-toast';
// import api from "../../api/api"; // Make sure you use your configured axios instance

// const PaymentsManagement = () => {
//   const [payments, setPayments] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [generating, setGenerating] = useState(false);

//   const [filters, setFilters] = useState({
//     status: 'all',
//     search: ''
//   });

//   // ✅ FETCH FROM NEW GLOBAL BACKEND ROUTE
//   const fetchPayments = async () => {
//     try {
//       setLoading(true);
//       // Ensure this matches the route you create for getAllPayments in your backend
//       const res = await api.get('/bills/admin/payments'); 
      
//       // We expect res.data to be an array of payments directly
//       const data = res.data || [];

//       const formatted = data.map((p, index) => ({
//         id: p._id || index,
//         user: p.user?.name || "Unknown User",
//         accountNumber: p.user?.accountNumber || "N/A",
//         amount: p.amount,
//         status: p.status,
//         paymentDate: new Date(p.createdAt || p.paidAt).toLocaleString(),
//         method: p.method,
//         transactionId: p.transactionId || 'Pending',
//       }));

//       setPayments(formatted);
//     } catch (error) {
//       console.error(error);
//       toast.error("Failed to load payments");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchPayments();
//     const interval = setInterval(fetchPayments, 10000); // Polling every 10s is safer than 5s
//     return () => clearInterval(interval);
//   }, []);

//  // ✅ NEW: Trigger Billing Cycle Manually
//   const handleGenerateBills = async () => {
//     if(!window.confirm("Are you sure you want to generate bills for all users for this month?")) return;
    
//     try {
//       setGenerating(true);
      
//       // Get the token from storage
//       const token = localStorage.getItem('token'); 

//       // Send the request with the Authorization header
//       const res = await api.post('/bills/admin/generate-bills', {}, {
//         headers: {
//           Authorization: `Bearer ${token}`
//         }
//       });

//       toast.success(res.data.message);
//     } catch (error) {
//       console.error(error);
//       // If the error persists, check if the token exists in localStorage
//       const errorMessage = error.response?.status === 403 
//         ? "Access Denied: You must be an Admin." 
//         : (error.response?.data?.message || "Failed to generate bills");
      
//       toast.error(errorMessage);
//     } finally {
//       setGenerating(false);
//     }
//   };
//   // ✅ FILTERS (Updated to search by User or Account Number instead of billNumber)
//   const filteredPayments = payments.filter(p =>
//     (filters.status === 'all' || p.status === filters.status) &&
//     (filters.search === '' ||
//       p.user.toLowerCase().includes(filters.search.toLowerCase()) ||
//       p.accountNumber.toLowerCase().includes(filters.search.toLowerCase()))
//   );

//   // ✅ STATS
//   const stats = {
//     total: payments.length,
//     completed: payments.filter(p => p.status === 'completed').length,
//     pending: payments.filter(p => p.status === 'pending').length,
//     totalRevenue: payments.filter(p => p.status === 'completed').reduce((sum, p) => sum + p.amount, 0),
//   };

//   return (
//     <div className="space-y-6 p-6 w-full">

//       {/* HEADER */}
//       <div className="bg-white p-6 rounded-xl shadow flex justify-between items-center">
//         <div>
//           <h1 className="text-2xl font-bold">Payments Management</h1>
//           <p className="text-gray-500">Real-time payment tracking</p>
//         </div>
        
//         {/* The Magic Button to create bills so the User UI isn't empty! */}
//         <button 
//           onClick={handleGenerateBills}
//           disabled={generating}
//           className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
//         >
//           {generating ? <Loader className="animate-spin" size={18} /> : <PlayCircle size={18} />}
//           {generating ? 'Generating...' : 'Run Monthly Billing'}
//         </button>
//       </div>

//       {/* STATS */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//         <Stat title="Total Transactions" value={stats.total} />
//         <Stat title="Successful Payments" value={stats.completed} />
//         <Stat title="Total Revenue" value={`KES ${stats.totalRevenue.toLocaleString()}`} />
//         <Stat title="Pending Prompts" value={stats.pending} />
//       </div>

//       {/* FILTER */}
//       <div className="bg-white p-4 rounded-xl shadow flex gap-4">
//         <select
//           onChange={(e) => setFilters({ ...filters, status: e.target.value })}
//           className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//         >
//           <option value="all">All Statuses</option>
//           <option value="completed">Completed</option>
//           <option value="pending">Pending</option>
//           <option value="failed">Failed</option>
//         </select>

//         <input
//           placeholder="Search by customer name or account..."
//           className="border p-2 rounded flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
//           onChange={(e) => setFilters({ ...filters, search: e.target.value })}
//         />
//       </div>

//       {/* TABLE */}
//       <div className="bg-white rounded-xl shadow overflow-hidden">
//         <table className="w-full">
//           <thead className="bg-gray-100 text-left">
//             <tr>
//               <th className="p-4 font-semibold text-gray-600">Customer</th>
//               <th className="p-4 font-semibold text-gray-600">Account No</th>
//               <th className="p-4 font-semibold text-gray-600">Amount</th>
//               <th className="p-4 font-semibold text-gray-600">Method</th>
//               <th className="p-4 font-semibold text-gray-600">Status</th>
//               <th className="p-4 font-semibold text-gray-600">Date</th>
//             </tr>
//           </thead>

//           <tbody>
//             {filteredPayments.map(p => (
//               <tr key={p.id} className="border-t hover:bg-gray-50">
//                 <td className="p-4 font-medium">{p.user}</td>
//                 <td className="p-4 text-gray-600">{p.accountNumber}</td>
//                 <td className="p-4 font-bold text-gray-900">KES {p.amount.toLocaleString()}</td>
//                 <td className="p-4">
//                   <span className="text-xs text-gray-500 block">{p.method}</span>
//                   <span className="text-xs font-mono">{p.transactionId}</span>
//                 </td>
//                 <td className="p-4">
//                   <span className={`text-xs px-2 py-1 rounded-full ${
//                     p.status === 'completed' ? 'bg-green-100 text-green-700' : 
//                     p.status === 'failed' ? 'bg-red-100 text-red-700' : 
//                     'bg-yellow-100 text-yellow-700'
//                   }`}>
//                     {p.status}
//                   </span>
//                 </td>
//                 <td className="p-4 text-sm text-gray-600">{p.paymentDate}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         {filteredPayments.length === 0 && (
//           <p className="text-center p-8 text-gray-400">
//             No payments found matching your criteria.
//           </p>
//         )}
//       </div>
//     </div>
//   );
// };

// // Small reusable stat component
// const Stat = ({ title, value }) => (
//   <div className="bg-white p-4 rounded-xl shadow border-l-4 border-blue-500">
//     <p className="text-gray-500 text-sm font-medium">{title}</p>
//     <h2 className="text-2xl font-bold text-gray-800 mt-1">{value}</h2>
//   </div>
// );

// export default PaymentsManagement;


import React, { useState, useEffect } from 'react';
import { Loader, PlayCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import api from "../../api/api";

const PaymentsManagement = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);

  const [filters, setFilters] = useState({
    status: 'all',
    search: ''
  });

  // ✅ Get auth headers with admin token
  const getAuthHeaders = () => {
    // Try to get admin token first, then fallback to regular token
    const token = localStorage.getItem('adminToken') || localStorage.getItem('token');
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  };

  // ✅ FETCH PAYMENTS
  const fetchPayments = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('adminToken') || localStorage.getItem('token');
      
      if (!token) {
        toast.error('Please login as admin');
        return;
      }
      
      const res = await fetch('http://localhost:5000/api/bills/admin/payments', {
        headers: getAuthHeaders()
      });
      
      if (res.status === 403) {
        toast.error('Access denied. Admin privileges required.');
        return;
      }
      
      if (res.status === 401) {
        toast.error('Session expired. Please login again.');
        localStorage.removeItem('adminToken');
        localStorage.removeItem('token');
        window.location.href = '/admin/login';
        return;
      }
      
      const data = await res.json();
      const paymentsData = data.data || data || [];
      
      const formatted = paymentsData.map((p, index) => ({
        id: p._id || index,
        user: p.user?.name || p.user?.fullName || "Unknown User",
        accountNumber: p.user?.accountNumber || "N/A",
        amount: p.amount,
        status: p.status,
        paymentDate: new Date(p.createdAt || p.paidAt || p.date).toLocaleString(),
        method: p.method || 'M-Pesa',
        transactionId: p.transactionId || p.mpesaReceiptNumber || 'Pending',
      }));
      
      setPayments(formatted);
    } catch (error) {
      console.error('Fetch payments error:', error);
      toast.error("Failed to load payments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
    const interval = setInterval(fetchPayments, 30000);
    return () => clearInterval(interval);
  }, []);

  // ✅ Generate Bills - Fixed with proper token handling
  const handleGenerateBills = async () => {
    if(!window.confirm("Are you sure you want to generate bills for all users for this month?")) return;
    
    try {
      setGenerating(true);
      
      const token = localStorage.getItem('adminToken') || localStorage.getItem('token');
      
      if (!token) {
        toast.error('Please login as admin');
        return;
      }
      
      const response = await fetch('http://localhost:5000/api/bills/admin/generate-bills', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.status === 403) {
        toast.error('Access Denied: Admin privileges required.');
        return;
      }
      
      if (response.status === 401) {
        toast.error('Session expired. Please login again.');
        localStorage.removeItem('adminToken');
        localStorage.removeItem('token');
        window.location.href = '/admin/login';
        return;
      }
      
      const data = await response.json();
      toast.success(data.message || 'Bills generated successfully');
      fetchPayments(); // Refresh the list
      
    } catch (error) {
      console.error('Generate bills error:', error);
      toast.error(error.response?.data?.message || "Failed to generate bills");
    } finally {
      setGenerating(false);
    }
  };
  
  // ✅ FILTERS
  const filteredPayments = payments.filter(p =>
    (filters.status === 'all' || p.status === filters.status) &&
    (filters.search === '' ||
      p.user.toLowerCase().includes(filters.search.toLowerCase()) ||
      p.accountNumber.toLowerCase().includes(filters.search.toLowerCase()))
  );

  // ✅ STATS
  const stats = {
    total: payments.length,
    completed: payments.filter(p => p.status === 'completed' || p.status === 'paid').length,
    pending: payments.filter(p => p.status === 'pending' || p.status === 'unpaid').length,
    totalRevenue: payments.filter(p => p.status === 'completed' || p.status === 'paid').reduce((sum, p) => sum + (p.amount || 0), 0),
  };

  if (loading && payments.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader className="animate-spin" size={32} />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6 w-full">

      {/* HEADER */}
      <div className="bg-white p-6 rounded-xl shadow flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Payments Management</h1>
          <p className="text-gray-500">Real-time payment tracking</p>
        </div>
        
        <button 
          onClick={handleGenerateBills}
          disabled={generating}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
        >
          {generating ? <Loader className="animate-spin" size={18} /> : <PlayCircle size={18} />}
          {generating ? 'Generating...' : 'Run Monthly Billing'}
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Stat title="Total Transactions" value={stats.total} />
        <Stat title="Successful Payments" value={stats.completed} />
        <Stat title="Total Revenue" value={`KES ${stats.totalRevenue.toLocaleString()}`} />
        <Stat title="Pending Payments" value={stats.pending} />
      </div>

      {/* FILTER */}
      <div className="bg-white p-4 rounded-xl shadow flex gap-4">
        <select
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={filters.status}
        >
          <option value="all">All Statuses</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
          <option value="failed">Failed</option>
        </select>

        <input
          placeholder="Search by customer name or account..."
          className="border p-2 rounded flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-4 font-semibold text-gray-600">Customer</th>
              <th className="p-4 font-semibold text-gray-600">Account No</th>
              <th className="p-4 font-semibold text-gray-600">Amount</th>
              <th className="p-4 font-semibold text-gray-600">Method</th>
              <th className="p-4 font-semibold text-gray-600">Status</th>
              <th className="p-4 font-semibold text-gray-600">Date</th>
            </tr>
          </thead>

          <tbody>
            {filteredPayments.map(p => (
              <tr key={p.id} className="border-t hover:bg-gray-50">
                <td className="p-4 font-medium">{p.user}</td>
                <td className="p-4 text-gray-600">{p.accountNumber}</td>
                <td className="p-4 font-bold text-gray-900">KES {p.amount?.toLocaleString()}</td>
                <td className="p-4">
                  <span className="text-xs text-gray-500 block">{p.method}</span>
                  <span className="text-xs font-mono">{p.transactionId}</span>
                </td>
                <td className="p-4">
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    p.status === 'completed' || p.status === 'paid' ? 'bg-green-100 text-green-700' : 
                    p.status === 'failed' ? 'bg-red-100 text-red-700' : 
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {p.status}
                  </span>
                </td>
                <td className="p-4 text-sm text-gray-600">{p.paymentDate}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredPayments.length === 0 && !loading && (
          <p className="text-center p-8 text-gray-400">
            No payments found matching your criteria.
          </p>
        )}
      </div>
    </div>
  );
};

const Stat = ({ title, value }) => (
  <div className="bg-white p-4 rounded-xl shadow border-l-4 border-blue-500">
    <p className="text-gray-500 text-sm font-medium">{title}</p>
    <h2 className="text-2xl font-bold text-gray-800 mt-1">{value}</h2>
  </div>
);

export default PaymentsManagement;