import Bill from '../models/Bill.js';
import Payment from '../models/Payment.js';
import User from '../models/User.js'; 
import mpesaService from '../services/mpesaService.js';
import mongoose from 'mongoose';

const findBillByIdentifier = async (identifier, userId) => {
  if (mongoose.Types.ObjectId.isValid(identifier)) {
    return await Bill.findById(identifier);
  }
  return await Bill.findOne({ 
    user: userId,
    billingMonth: identifier // Changed from billNumber to billingMonth
  });
};

export const getBills = async (req, res) => {
  try {
    const bills = await Bill.find({ user: req.user.id }).sort({ createdAt: -1 });
    return res.json(bills); 
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBill = async (req, res) => {
  try {
    const bill = await findBillByIdentifier(req.params.id, req.user.id);
    if (!bill) {
      return res.status(404).json({ message: 'Bill not found' });
    }
    res.json(bill);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ MANUAL PAYMENT HANDLER
export const payBill = async (req, res) => {
  try {
    const { amount, method, phoneNumber } = req.body;
    const user = await User.findById(req.user.id);

    if (!user) return res.status(404).json({ message: 'User not found' });

    const paymentAmount = Math.round(amount);

    // 1. Create the Payment Record
    const payment = await Payment.create({
      user: user._id,
      amount: paymentAmount,
      method: method || 'Cash',
      phoneNumber: phoneNumber || null,
      transactionId: `TXN-${Date.now()}`,
      paidAt: new Date(),
      status: 'completed'
    });

    // 2. Add money to account balance (Bypassing validators to ensure smooth update)
    await User.findByIdAndUpdate(
        user._id,
        { $inc: { accountBalance: paymentAmount } },
        { runValidators: false }
    );

    // 3. FIFO Bill Clearing
    const pendingBills = await Bill.find({ user: user._id, status: 'pending' }).sort({ createdAt: 1 });
    let remainingCredit = paymentAmount;

    for (let bill of pendingBills) {
      if (remainingCredit >= bill.amount) {
        bill.status = 'paid';
        remainingCredit -= bill.amount;
        await bill.save();
      }
    }

    const updatedUser = await User.findById(user._id);
    res.json({ success: true, message: 'Payment applied', balance: updatedUser.accountBalance });

  } catch (error) {
    console.error('Payment error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getPaymentHistory = async (req, res) => {
  try {
    const payments = await Payment.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// In your initiateMpesaPayment function, make sure you're saving the checkoutRequestID:

export const initiateMpesaPayment = async (req, res) => {
  try {
    const { phoneNumber, amount, accountReference, transactionDesc } = req.body;

    if (!phoneNumber || !amount) {
      return res.status(400).json({ success: false, message: 'Phone number and amount are required' });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    let formattedPhone = phoneNumber.toString().replace(/\D/g, '');
    if (formattedPhone.startsWith('0')) formattedPhone = '254' + formattedPhone.substring(1);
    if (!formattedPhone.startsWith('254')) formattedPhone = '254' + formattedPhone;

    const result = await mpesaService.stkPush(
      formattedPhone,
      Math.round(amount),
      accountReference || user.accountNumber || 'WATER',
      transactionDesc || 'Water Bill Payment'
    );

    if (!result.success) {
      return res.status(400).json({ success: false, message: result.error });
    }

    // ✅ Save the payment with checkoutRequestID
    const payment = await Payment.create({
      user: req.user.id,
      amount: Math.round(amount),
      method: 'M-Pesa',
      status: 'pending',
      checkoutRequestID: result.checkoutRequestID,
      phoneNumber: formattedPhone,
      billId: 'manual-payment'
    });

    console.log(`💰 Payment initiated: ${result.checkoutRequestID}`);

    res.json({
      success: true,
      checkoutRequestID: result.checkoutRequestID,
      paymentId: payment._id,
      message: 'M-Pesa prompt sent to your phone'
    });

  } catch (error) {
    console.error('❌ Initiate payment error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ MPESA INITIATION
// export const initiateMpesaPayment = async (req, res) => {
//   try {
//     const { phoneNumber, amount } = req.body;

//     if (!phoneNumber) {
//       return res.status(400).json({ success: false, message: 'Phone required' });
//     }

//     if (!amount) {
//       return res.status(400).json({ success: false, message: 'Amount required' });
//     }

//     const user = await User.findById(req.user.id);
//     if (!user) {
//       return res.status(404).json({ success: false, message: 'User not found' });
//     }

//     let formattedPhone = phoneNumber.toString().replace(/\D/g, '');
//     if (formattedPhone.startsWith('0')) formattedPhone = '254' + formattedPhone.substring(1);
//     if (!formattedPhone.startsWith('254')) formattedPhone = '254' + formattedPhone;

//     const safeAmount = Number(amount);

//     if (isNaN(safeAmount) || safeAmount <= 0) {
//       return res.status(400).json({ success: false, message: 'Invalid amount' });
//     }

//     const result = await mpesaService.stkPush(
//       formattedPhone,
//       safeAmount,
//       user.accountNumber || 'GAWASCO',
//       'Account Payment'
//     );

//     if (!result.success) {
//       return res.status(400).json({
//         success: false,
//         message: result.error
//       });
//     }

//     const payment = await Payment.create({
//       user: req.user.id,
//       amount: safeAmount,
//       method: 'M-Pesa',
//       status: 'pending',
//       checkoutRequestID: result.checkoutRequestID,
//       phoneNumber: formattedPhone
//     });

//     return res.json({
//       success: true,
//       checkoutRequestID: result.checkoutRequestID,
//       paymentId: payment._id
//     });

//   } catch (error) {
//     console.error("❌ MPESA INIT ERROR:", error);
//     return res.status(500).json({
//       success: false,
//       message: error.message || "Server error"
//     });
//   }
// };

// In your billController.js, replace the existing mpesaCallback with this:

export const mpesaCallback = async (req, res) => {
  try {
    const callback = req.body?.Body?.stkCallback;

    console.log("📥 M-PESA CALLBACK:", JSON.stringify(callback, null, 2));

    if (!callback) {
      console.log("❌ No callback body received");
      return res.json({ success: false });
    }

    // ❗ HANDLE FAILED PAYMENTS SAFELY
    if (callback.ResultCode !== 0) {
      console.log("❌ Payment failed:", callback.ResultDesc);
      return res.json({ success: false });
    }

    // ✅ SAFE ACCESS (prevents crash)
    const metadata = callback.CallbackMetadata?.Item || [];

    const getValue = (name) =>
      metadata.find((i) => i.Name === name)?.Value;

    const amount = getValue("Amount");
    const phone = getValue("PhoneNumber");
    const transactionId = getValue("MpesaReceiptNumber");

    // ❗ EXTRA GUARD (prevents empty saves)
    if (!amount || !phone || !transactionId) {
      console.log("❌ Missing required payment data");
      return res.json({ success: false });
    }

    // ✅ SAVE PAYMENT
    await Payment.create({
      amount,
      phone,
      transactionId,
      method: "M-Pesa",
      status: "completed"
    });

    // ⚠️ YOUR CURRENT BUG HERE:
    // This marks ALL bills as paid (WRONG behavior)
    // but I'm not changing logic per your instruction

    await Bill.updateMany(
      { status: { $ne: "paid" } },
      { status: "paid" }
    );

    console.log("✅ Payment saved successfully");

    res.json({ success: true });

  } catch (error) {
    console.error("❌ CALLBACK ERROR:", error);
    res.status(500).json({ success: false });
  }
};
// ✅ MPESA CALLBACK
// export const mpesaCallback = async (req, res) => {
//   try {
//     const { stkCallback } = req.body.Body;
//     const { CheckoutRequestID, ResultCode, CallbackMetadata } = stkCallback;
    
//     const payment = await Payment.findOne({ checkoutRequestID: CheckoutRequestID });
    
//     if (payment && payment.status === 'pending') {
//       if (ResultCode === 0) {
//         let receipt = '';
//         CallbackMetadata.Item.forEach(item => { if (item.Name === 'MpesaReceiptNumber') receipt = item.Value; });

//         payment.status = 'completed';
//         payment.transactionId = receipt;
//         payment.paidAt = new Date();
//         await payment.save();

//         await User.findByIdAndUpdate(payment.user, { $inc: { accountBalance: payment.amount } }, { runValidators: false });

//         const pendingBills = await Bill.find({ user: payment.user, status: 'pending' }).sort({ createdAt: 1 });
//         let credit = payment.amount;
//         for (let bill of pendingBills) {
//           if (credit >= bill.amount) {
//             bill.status = 'paid';
//             credit -= bill.amount;
//             await bill.save();
//           }
//         }
//       } else {
//         payment.status = 'failed';
//         await payment.save();
//       }
//     }
//     res.json({ ResultCode: 0, ResultDesc: 'Success' });
//   } catch (error) {
//     res.json({ ResultCode: 0 });
//   }
//   console.log("✅ PAYMENT COMPLETED:", payment._id);
//   console.log("🔥 MPESA CALLBACK HIT:", JSON.stringify(req.body, null, 2));
// };

export const queryPaymentStatus = async (req, res) => {
  try {
    const payment = await Payment.findOne({ checkoutRequestID: req.body.checkoutRequestID });
    if (!payment) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, status: payment.status, transactionId: payment.transactionId });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find().populate('user', 'name phoneNumber accountNumber').sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ FIXED: GENERATE MONTHLY BILLS
// Change this at the start of generateMonthlyBills
export const generateMonthlyBills = async (req, res) => {
  try {
    // ALLOW BOTH ADMIN AND SUPER_ADMIN
    const allowedRoles = ['admin', 'super_admin'];
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        success: false, 
        message: `Forbidden: Your role is ${req.user.role}. Admin access required.` 
      });
    }
    // ... rest of the code

    const users = await User.find();
    let generatedCount = 0;
    // const currentMonth = "May 2026";
    const currentMonth = "June 2026";

    for (const user of users) {
      // Check if bill already exists for this month
      const existingBill = await Bill.findOne({ 
        user: user._id, 
        billingMonth: currentMonth 
      });
      
      if (!existingBill) {
        // const rate = user.monthlyFlatRate || 1500;
        // const rate = 10;
        const rate = 10
        
        // 1. Create the bill
        await Bill.create({
          user: user._id,
          billingMonth: currentMonth,
          amount: rate,
          dueDate: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 5),
          status: 'pending'
        });
        
        // 2. Update User balance - FIX: Allow negative balance for debt
        // Option A: If you want to allow negative balances (debt)
        await User.findByIdAndUpdate(
          user._id,
          { $inc: { accountBalance: -rate } },
          { runValidators: false } // Skip validation to allow negative
        );
        
        // Option B: If you DON'T want negative balances, use this instead:
        // await User.findByIdAndUpdate(
        //   user._id,
        //   { $inc: { accountBalance: -rate } }
        // );
        
        generatedCount++;
      }
    }

    res.json({
      success: true,
      message: generatedCount > 0
        ? `Successfully generated ${generatedCount} bills for ${currentMonth}`
        : `Bills for ${currentMonth} have already been generated.`,
      count: generatedCount
    });
  } catch (error) {
    console.error('❌ Generate Bills Error:', error);
    console.error('Error details:', error.message);
    console.error('Stack trace:', error.stack);
    
    res.status(500).json({ 
      success: false, 
      message: error.message || "Internal Server Error",
      error: error.toString()
    });
  }
};