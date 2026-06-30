import express from 'express';
import {
  getBills,
  getBill,
  payBill,
  getPaymentHistory,
  initiateMpesaPayment,
  mpesaCallback,
  queryPaymentStatus,
  getAllPayments,
  generateMonthlyBills
} from '../controllers/billController.js';
import { protect } from '../middleware/auth.js';

// ✅ FIXED: Imported the service so the test route doesn't crash
import mpesaService from '../services/mpesaService.js'; 

const router = express.Router();

// ✅ Public M-Pesa callback route (Safaricom calls this)
router.post('/mpesa/callback', mpesaCallback);

// ✅ All routes below require authentication
router.use(protect);

// ==========================================
// 👑 ADMIN ROUTES (MUST BE HIGH UP!)
// ==========================================
// Fixed order AND fixed URL to match React frontend
router.get('/admin/payments', getAllPayments);
// billRoutes.js
router.post('/admin/generate-bills', generateMonthlyBills);


// ==========================================
// 👤 USER ROUTES
// ==========================================
// Payment history 
router.get('/payments/history', getPaymentHistory);

// M-Pesa routes
router.post('/mpesa/initiate', initiateMpesaPayment);
router.post('/mpesa/query', queryPaymentStatus);

// Bill routes
router.get('/', getBills);


// ==========================================
// ⚠️ DYNAMIC ROUTES (MUST BE AT THE VERY BOTTOM!)
// ==========================================
router.get('/:id', getBill);
router.post('/:id/pay', payBill);


// Test M-Pesa endpoint (temporary)
router.post('/test-mpesa', async (req, res) => {
  try {
    console.log('🧪 Testing M-Pesa connection...');
    const result = await mpesaService.stkPush(
      '254708374149', // Replace with your actual test number
      1,              // Good practice to test with 1 Ksh
      'TEST001',
      'Test Payment'
    );
    res.json(result);
  } catch (error) {
    console.error('Test error:', error);
    res.status(500).json({ error: error.message });
  }
});
// router.post('/mpesa/callback', mpesaCallback);

export default router;