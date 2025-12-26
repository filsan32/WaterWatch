import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
const api = axios.create({ baseURL: API_BASE_URL, headers: {'Content-Type':'application/json'} });
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  const userId = localStorage.getItem('userId');
  if (userId) config.headers['x-user-id'] = userId; // for simple auth stub
  return config;
});


// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const issueAPI = {
  getAllIssues: (filters) => api.get('/issues', { params: filters }),
  getIssue: (id) => api.get(`/issues/${id}`),
  createIssue: (data) => api.post('/issues', data),
  updateIssueStatus: (id, status) => api.patch(`/issues/${id}/status`, { status }),
};

export const userAPI = {
  getUsers: (filters) => api.get('/users', { params: filters }),
  updateUser: (id, data) => api.patch(`/users/${id}`, data),
  blockUser: (id) => api.patch(`/users/${id}/block`),
};

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
};

// ✅ Stations API
export const stationsAPI = {
  getStations: () => api.get('/stations'),
  getStation: (id) => api.get(`/stations/${id}`),
  addStation: (data) => api.post('/stations', data),
  updateStation: (id, data) => api.patch(`/stations/${id}`, data),
  deleteStation: (id) => api.delete(`/stations/${id}`),
};

// Bills API
export const billsAPI = {
  // User: Get my bills
  getMyBills: () => api.get('/bills/my'),
  
  // User: Pay a bill
  payBill: (billId, paymentData) => api.post(`/bills/${billId}/pay`, paymentData),
  
  // Admin: Get all bills
  getAllBills: () => api.get('/bills/admin/all'),
  
  // Admin: Get specific user bills
  getUserBills: (userId) => api.get(`/bills/admin/user/${userId}`),
  
  // Admin: Update bill status
  updateBillStatus: (billId, status) => api.put(`/bills/admin/${billId}/status`, { status }),
};


export const analyticsAPI = {
  getData: () => fetch("/api/analytics").then(res => res.json()),
};

// POST /api/payments/stk-push
router.post("/stk-push", async (req, res) => {
  const { phone, amount, billId, userId } = req.body;

  const token = await getMpesaAccessToken();

  const timestamp = getTimestamp();
  const password = Buffer.from(
    `${process.env.MPESA_SHORTCODE}${process.env.MPESA_PASSKEY}${timestamp}`
  ).toString("base64");

  const response = await axios.post(
    "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest",
    {
      BusinessShortCode: process.env.MPESA_SHORTCODE,
      Password: password,
      Timestamp: timestamp,
      TransactionType: "CustomerPayBillOnline",
      Amount: amount,
      PartyA: phone,
      PartyB: process.env.MPESA_SHORTCODE,
      PhoneNumber: phone,
      CallBackURL: process.env.MPESA_CALLBACK_URL,
      AccountReference: billId,
      TransactionDesc: "Water Bill Payment"
    },
    {
      headers: { Authorization: `Bearer ${token}` }
    }
  );

  // Save pending payment
  await Payment.create({
    billId,
    userId,
    phone,
    amount,
    status: "pending",
    checkoutRequestID: response.data.CheckoutRequestID
  });

  res.json({ message: "STK push sent" });
});

// POST /api/mpesa/callback
router.post("/callback", async (req, res) => {
  const stk = req.body.Body.stkCallback;

  if (stk.ResultCode === 0) {
    const metadata = stk.CallbackMetadata.Item;
    const receipt = metadata.find(i => i.Name === "MpesaReceiptNumber").Value;

    const payment = await Payment.findOne({
      checkoutRequestID: stk.CheckoutRequestID
    });

    payment.status = "completed";
    payment.receipt = receipt;
    await payment.save();

    // Mark bill as paid
    await Bill.findByIdAndUpdate(payment.billId, {
      status: "paid"
    });

    // OPTIONAL SMS
    sendSMS(payment.phone, `Payment received. Receipt ${receipt}`);
  }

  res.json({ ok: true });
});


export default api;
