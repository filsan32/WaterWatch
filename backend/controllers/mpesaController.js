// import mpesaService from '../services/mpesaService.js';
// import Payment from '../models/Payment.js';
// import Bill from '../models/Bill.js';

// // ✅ 1. INITIATE M-PESA PAYMENT (STK PUSH)
// export const initiateMpesaPayment = async (req, res) => {
//   try {
//     const { billId, phoneNumber, amount } = req.body;

//     // Validate inputs
//     if (!billId || !phoneNumber || !amount) {
//       return res.status(400).json({
//         success: false,
//         message: 'Bill ID, phone number, and amount are required'
//       });
//     }

//     // Get bill details
//     const bill = await Bill.findById(billId);
//     if (!bill) {
//       return res.status(404).json({
//         success: false,
//         message: 'Bill not found'
//       });
//     }

//     // Check if already paid
//     if (bill.status === 'paid') {
//       return res.status(400).json({
//         success: false,
//         message: 'Bill already paid'
//       });
//     }

//     // Format phone number
//     let formattedPhone = phoneNumber.toString().replace(/\D/g, '');
//     if (formattedPhone.startsWith('0')) {
//       formattedPhone = '254' + formattedPhone.substring(1);
//     }
//     if (!formattedPhone.startsWith('254')) {
//       formattedPhone = '254' + formattedPhone;
//     }

//     // Initiate STK Push
//     const result = await mpesaService.stkPush(
//       formattedPhone,
//       amount,
//       bill.billNumber,
//       `Water Bill Payment - ${bill.billNumber}`
//     );

//     if (!result.success) {
//       return res.status(400).json({
//         success: false,
//         message: result.error
//       });
//     }

//     // Create payment record
//     const payment = await Payment.create({
//       user: req.user.id,
//       billId: bill._id,
//       amount: amount,
//       method: 'M-Pesa',
//       status: 'pending',
//       checkoutRequestID: result.checkoutRequestID,
//       merchantRequestID: result.merchantRequestID,
//       phoneNumber: formattedPhone
//     });

//     res.json({
//       success: true,
//       message: 'Payment initiated. Please check your phone for M-Pesa prompt.',
//       checkoutRequestID: result.checkoutRequestID,
//       paymentId: payment._id
//     });

//   } catch (error) {
//     console.error('Initiate payment error:', error);
//     res.status(500).json({
//       success: false,
//       message: error.message || 'Payment initiation failed'
//     });
//   }
// };

// // ✅ 2. M-PESA CALLBACK (Safaricom sends payment result here)
// export const mpesaCallback = async (req, res) => {
//   console.log('M-Pesa Callback received:', JSON.stringify(req.body, null, 2));

//   try {
//     const { stkCallback } = req.body.Body;
//     const { 
//       MerchantRequestID, 
//       CheckoutRequestID, 
//       ResultCode, 
//       ResultDesc,
//       CallbackMetadata
//     } = stkCallback;

//     // Find the payment
//     const payment = await Payment.findOne({ checkoutRequestID: CheckoutRequestID });
    
//     if (!payment) {
//       console.log('Payment not found for CheckoutRequestID:', CheckoutRequestID);
//       // Still return success to Safaricom
//       return res.json({ ResultCode: 0, ResultDesc: 'Success' });
//     }

//     if (ResultCode === 0) {
//       // Payment successful
//       let amount = 0;
//       let receipt = '';
//       let transactionDate = '';

//       if (CallbackMetadata && CallbackMetadata.Item) {
//         CallbackMetadata.Item.forEach(item => {
//           if (item.Name === 'Amount') amount = item.Value;
//           if (item.Name === 'MpesaReceiptNumber') receipt = item.Value;
//           if (item.Name === 'TransactionDate') transactionDate = item.Value;
//         });
//       }

//       // Update payment record
//       payment.status = 'completed';
//       payment.transactionId = receipt;
//       payment.transactionDate = transactionDate;
//       payment.resultCode = ResultCode;
//       payment.resultDesc = ResultDesc;
//       await payment.save();

//       // Update bill
//       const bill = await Bill.findById(payment.billId);
//       if (bill && bill.status !== 'paid') {
//         const paymentRecord = {
//           amount: payment.amount,
//           method: 'M-Pesa',
//           transactionId: receipt,
//           paidAt: new Date(),
//           status: 'completed'
//         };

//         bill.payments.push(paymentRecord);

//         const totalPaid = bill.payments.reduce((sum, p) => sum + p.amount, 0);
//         if (totalPaid >= bill.amount) {
//           bill.status = 'paid';
//         } else {
//           bill.status = 'partial';
//         }

//         await bill.save();
//       }

//       console.log('✅ Payment successful:', { receipt, amount, checkoutRequestID: CheckoutRequestID });

//     } else {
//       // Payment failed
//       payment.status = 'failed';
//       payment.resultCode = ResultCode;
//       payment.resultDesc = ResultDesc;
//       await payment.save();
      
//       console.log('❌ Payment failed:', { ResultCode, ResultDesc, checkoutRequestID: CheckoutRequestID });
//     }

//     // Always respond with success to Safaricom
//     res.json({ ResultCode: 0, ResultDesc: 'Success' });

//   } catch (error) {
//     console.error('Callback processing error:', error);
//     // Still return success to Safaricom
//     res.json({ ResultCode: 0, ResultDesc: 'Success' });
//   }
// };

// // ✅ 3. QUERY PAYMENT STATUS
// export const queryPaymentStatus = async (req, res) => {
//   try {
//     const { checkoutRequestID } = req.body;

//     if (!checkoutRequestID) {
//       return res.status(400).json({
//         success: false,
//         message: 'CheckoutRequestID is required'
//       });
//     }

//     // First check local database
//     const payment = await Payment.findOne({ checkoutRequestID });
    
//     if (payment) {
//       return res.json({
//         success: true,
//         status: payment.status,
//         transactionId: payment.transactionId,
//         amount: payment.amount,
//         resultCode: payment.resultCode,
//         resultDesc: payment.resultDesc
//       });
//     }

//     // If not found locally, query Safaricom
//     const result = await mpesaService.queryTransactionStatus(checkoutRequestID);
    
//     res.json({
//       success: true,
//       data: result
//     });

//   } catch (error) {
//     console.error('Query error:', error);
//     res.status(500).json({
//       success: false,
//       message: error.message || 'Failed to query payment status'
//     });
//   }
// };

// // ✅ 4. GET PAYMENT HISTORY
// export const getPaymentHistory = async (req, res) => {
//   try {
//     const payments = await Payment.find({ user: req.user.id })
//       .populate('billId')
//       .sort({ createdAt: -1 });

//     const formattedPayments = payments.map(payment => ({
//       id: payment._id,
//       billNumber: payment.billId?.billNumber || 'N/A',
//       amount: payment.amount,
//       method: payment.method,
//       status: payment.status,
//       transactionId: payment.transactionId,
//       phoneNumber: payment.phoneNumber,
//       date: payment.createdAt,
//       resultDesc: payment.resultDesc
//     }));

//     res.json({
//       success: true,
//       data: formattedPayments
//     });

//   } catch (error) {
//     console.error('History error:', error);
//     res.status(500).json({
//       success: false,
//       message: error.message || 'Failed to fetch payment history'
//     });
//   }
// };