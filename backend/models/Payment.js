import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  billId: {
    type: mongoose.Schema.Types.Mixed,  // ✅ Changed from ObjectId to Mixed to accept both ObjectId and strings
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  method: {
    type: String,
    enum: ['M-Pesa', 'Cash', 'Bank'],
    default: 'M-Pesa'
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'pending'
  },
  checkoutRequestID: String,
  transactionId: String,
  phoneNumber: String,
  failureReason: String,
  isDemo: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

export default mongoose.model('Payment', paymentSchema);