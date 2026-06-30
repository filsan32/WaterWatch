import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Droplet, Clock, AlertCircle, CheckCircle,
  Loader, Receipt, Smartphone, CreditCard
} from 'lucide-react';
import toast from 'react-hot-toast';
import api from "../../api/api";

const WaterBills = () => {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Replaced selectedBill with generic payment states to handle both single bills and total balances
  const [paymentAmount, setPaymentAmount] = useState(0);
  const [paymentTitle, setPaymentTitle] = useState('');
  
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState({ phoneNumber: '' });
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [totalOutstanding, setTotalOutstanding] = useState(0);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchBills();
    fetchPaymentHistory();
  }, []);

  const fetchBills = async () => {
    try {
      setLoading(true);
      const res = await api.get('/bills');
      const data = res.data || [];
      
      setBills(data);
      calculateOutstanding(data);
    } catch (err) {
      console.error('Fetch error:', err);
      setBills([]);
      calculateOutstanding([]);
      toast.error("Failed to load bills from the server.");
    } finally {
      setLoading(false);
    }
  };

  const fetchPaymentHistory = async () => {
    try {
      const res = await api.get('/bills/payments/history');
      setHistory(res.data || []);
    } catch (err) {
      console.error('History error:', err);
      setHistory([]);
    }
  };

  const calculateOutstanding = (data) => {
    const total = data.reduce((sum, bill) => {
      if (bill.status?.toLowerCase() === 'paid') return sum;
      return sum + (bill.amount || 0);
    }, 0);
    setTotalOutstanding(total);
  };

  const getStatusConfig = (status) => {
    const s = status?.toLowerCase();
    if (s === 'paid') return { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100', label: 'Paid' };
    if (s === 'overdue') return { icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-100', label: 'Overdue' };
    return { icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-100', label: 'Pending' };
  };

  // Pay a specific month's bill
  const handlePayNow = (bill) => {
    setPaymentAmount(bill.amount);
    setPaymentTitle(bill.billingMonth || `Bill #${bill.billNumber}`);
    setPaymentDetails({ phoneNumber: '' });
    setShowPaymentModal(true);
  };

  // ✅ NEW: Pay the entire ledger balance at once
  const handlePayTotal = () => {
    if (totalOutstanding <= 0) {
      toast.success("Your account is fully paid!");
      return;
    }
    setPaymentAmount(totalOutstanding);
    setPaymentTitle("Total Outstanding Balance");
    setPaymentDetails({ phoneNumber: '' });
    setShowPaymentModal(true);
  };

  const handlePayment = async () => {
    let phone = (paymentDetails.phoneNumber || '').replace(/\D/g, '');

if (!paymentDetails.phoneNumber) {
  toast.error("Phone number is required");
  return;
}

if (phone.length < 10 || phone.length > 12) {
  toast.error("Enter valid phone number");
  return;
}

    try {
      setPaymentStatus('processing'); 
      
      let formattedPhone = phone;
      if (formattedPhone.startsWith('0')) formattedPhone = '254' + formattedPhone.substring(1);
      if (!formattedPhone.startsWith('254')) formattedPhone = '254' + formattedPhone;
      
      // ✅ UPDATED: API call now only requires amount and phone number
     const payload = {
  phoneNumber: formattedPhone, // ✅ change key
  amount: paymentAmount,
  accountReference: paymentTitle || "Water Bill",
  transactionDesc: "Water payment"
};

console.log("🚀 PAYLOAD:", payload);

const response = await api.post(
  '/bills/mpesa/initiate',
  payload,
  {
    headers: {
      "Content-Type": "application/json"
    }
  }
);
      
      if (response.data.success) {
        toast.success("M-Pesa prompt sent! Enter your PIN.");
        pollPaymentStatus(response.data.checkoutRequestID); 
      } else {
        toast.error(response.data.message);
        setPaymentStatus(null);
      }
    } catch (err) {
  console.error("❌ FULL ERROR:", err.response?.data || err);
  toast.error(err.response?.data?.message || "Payment failed");
  setPaymentStatus(null);
}
  };

  const pollPaymentStatus = async (checkoutID) => {
    let attempts = 0;
    const maxAttempts = 20;
    
    const interval = setInterval(async () => {
      try {
        const response = await api.post('/bills/mpesa/query', {
          checkoutRequestID: checkoutID
        });
        
        if (response.data.success) {
          const status = response.data.status;
          
          if (status === 'completed') {
            toast.success("Payment completed successfully!");
            clearInterval(interval);
            await fetchBills();
            await fetchPaymentHistory();
            setShowPaymentModal(false);
            setPaymentStatus(null);
          } else if (status === 'failed') {
            toast.error("Payment failed");
            clearInterval(interval);
            setPaymentStatus(null);
            setShowPaymentModal(false);
          }
        }
        
        attempts++;
        if (attempts >= maxAttempts) {
          clearInterval(interval);
          toast("Check your M-Pesa messages for payment status");
          setPaymentStatus(null);
          setShowPaymentModal(false);
        }
      } catch (err) {
        console.error('Polling error:', err);
        attempts++;
        if (attempts >= maxAttempts) {
          clearInterval(interval);
          setPaymentStatus(null);
          setShowPaymentModal(false);
        }
      }
    }, 3000);
  };

  const handleReceipt = (bill) => {
  const payment = history.find(h => h.amount === bill.amount);

  const text = `
GAWASCO WATER RECEIPT
------------------------
Billing: ${bill.billingMonth}
Amount: KES ${bill.amount}
Status: ${bill.status}
Transaction ID: ${payment?.transactionId || "N/A"}
Date: ${new Date().toLocaleString()}
  `;

  const blob = new Blob([text], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = `receipt-${bill.billingMonth}.txt`;
  a.click();
};

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold flex items-center gap-2 mb-6">
          <Droplet className="text-blue-600" /> Water Account
        </h1>

        {/* ✅ UPDATED: Added Pay Full Balance Button to the Banner */}
        <div className="bg-blue-600 text-white p-6 rounded-xl mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="opacity-90">Total Outstanding Balance</p>
            <h2 className="text-3xl font-bold">KES {totalOutstanding.toLocaleString()}</h2>
            <p className="text-sm opacity-75 mt-2">🔒 Secure M-Pesa payments</p>
          </div>
          
          {totalOutstanding > 0 && (
            <button 
              onClick={handlePayTotal}
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors shadow-lg"
            >
              <CreditCard size={20} /> Clear Balance
            </button>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {bills.map((bill) => {
            const config = getStatusConfig(bill.status);
            const StatusIcon = config.icon;
            const isPaid = bill.status?.toLowerCase() === 'paid';

            return (
              <div key={bill._id} className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  {/* ✅ UPDATED: Shows billingMonth instead of random ID */}
                  <h3 className="font-bold text-lg">{bill.billingMonth || `#${bill.billNumber}`}</h3>
                  <span className={`${config.bg} ${config.color} px-2 py-1 rounded text-xs flex items-center gap-1`}>
                    <StatusIcon size={14} /> {config.label}
                  </span>
                </div>
                <p className="text-gray-600">Monthly Fee: <b className="text-gray-900">KES {bill.amount?.toLocaleString()}</b></p>
                {/* ❌ REMOVED: Consumption logic */}
                
                <div className="flex gap-2 mt-4">
                  {!isPaid ? (
                    <button
                      onClick={() => handlePayNow(bill)}
                      className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                    >
                      <Smartphone size={16} /> Pay M-Pesa
                    </button>
                  ) : (
                    <div className="flex-1 bg-green-100 text-green-600 text-center py-2 rounded flex items-center justify-center gap-2">
                      <CheckCircle size={16} /> Paid
                    </div>
                  )}
                  <button
                    onClick={() => handleReceipt(bill)}
                    className="border p-2 rounded hover:bg-gray-100 transition-colors"
                    title="Download Receipt"
                  >
                    <Receipt size={18} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10">
          <h2 className="font-bold text-xl mb-3">Payment History</h2>
          {history.length === 0 && (
            <p className="text-gray-500 bg-white p-4 rounded text-center">No payments yet</p>
          )}
          {history.map((item, index) => (
            <div key={index} className="bg-white p-3 rounded shadow mb-2">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium">Amount: KES {item.amount?.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">
                    Method: {item.method || 'M-Pesa'}
                    {item.transactionId && ` | Ref: ${item.transactionId}`}
                  </p>
                </div>
                <span className={`text-xs px-2 py-1 rounded ${
                  item.status === 'completed' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                }`}>
                  {item.status || 'Completed'}
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-1">{new Date(item.createdAt || item.paidAt).toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {showPaymentModal && (
          <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white p-6 rounded-xl w-96 max-w-md"
            >
              <div className="text-center mb-4">
                <Smartphone className="w-12 h-12 text-green-600 mx-auto mb-2" />
                <h2 className="font-bold text-xl">Pay with M-Pesa</h2>
                <p className="text-gray-600 text-sm">{paymentTitle}</p>
              </div>

              <div className="bg-gray-50 p-3 rounded-lg mb-4">
                <p className="text-sm text-gray-600">Amount to Pay</p>
                <p className="text-2xl font-bold text-green-600">KES {paymentAmount.toLocaleString()}</p>
              </div>
              
              <label className="block text-sm font-medium mb-1">M-Pesa Phone Number</label>
              <input
                type="tel"
                placeholder="0712345678"
                className="w-full border p-3 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                value={paymentDetails.phoneNumber}
                onChange={(e) => setPaymentDetails({ phoneNumber: e.target.value })}
                disabled={paymentStatus === 'processing'}
              />
              
              <p className="text-xs text-gray-500 mb-4">
                You will receive an M-Pesa prompt on this number
              </p>

              <button
                onClick={handlePayment}
                disabled={paymentStatus === 'processing'}
                className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {paymentStatus === 'processing' ? (
                  <>
                    <Loader className="animate-spin" size={18} />
                    Processing...
                  </>
                ) : (
                  <>
                    <Smartphone size={18} />
                    Pay KES {paymentAmount.toLocaleString()}
                  </>
                )}
              </button>

              <button
                onClick={() => setShowPaymentModal(false)}
                className="mt-3 text-gray-500 hover:text-gray-700 w-full text-center"
                disabled={paymentStatus === 'processing'}
              >
                Cancel
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WaterBills;