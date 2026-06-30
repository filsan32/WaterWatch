// import express from 'express';
// import { 
//   initiateMpesaPayment, 
//   mpesaCallback, 
//   queryPaymentStatus,
//   getPaymentHistory
// } from '../controllers/mpesaController.js';
// import { protect } from '../middleware/auth.js';

// const router = express.Router();

// // ✅ Public callback route (Safaricom calls this)
// router.post('/callback', mpesaCallback);

// // ✅ Protected routes (require authentication)
// router.use(protect);
// router.post('/initiate', initiateMpesaPayment);
// router.post('/query', queryPaymentStatus);
// router.get('/history', getPaymentHistory);
// // Test endpoint - add to your routes temporarily
// router.post('/test-mpesa', async (req, res) => {
//   const result = await mpesaService.stkPush(
//     '254708374149', // Test number
//     10, // Amount (minimum 10 for sandbox)
//     'TEST001',
//     'Test Payment'
//   );
//   res.json(result);
// });

// export default router;