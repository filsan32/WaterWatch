import mongoose from 'mongoose';

const billSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // ✅ NEW: Replaces billNumber to clearly show the subscription period
  billingMonth: { 
    type: String, // e.g., "April 2026"
    required: true 
  },
  amount: {
    type: Number,
    required: true
  },
  // ❌ REMOVED: consumption (No longer needed for flat-rate)
  // ❌ REMOVED: embedded paymentSchema (Payments now apply to the User's overall balance, not a single bill)
  status: {
    type: String,
    enum: ['pending', 'paid', 'overdue'],
    default: 'pending'
  },
  dueDate: {
    type: Date,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Bill', billSchema);