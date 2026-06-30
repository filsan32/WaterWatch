import mongoose from 'mongoose';

const revenueSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  paymentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Payment'
  },
  amount: {
    type: Number,
    required: true
  },
  period: {
    type: String,
    enum: ['daily', 'weekly', 'monthly', 'quarterly', 'yearly'],
    required: true
  },
  month: {
    type: String, // e.g., 'January', 'February'
  },
  year: {
    type: Number
  },
  source: {
    type: String,
    enum: ['water-bills', 'connection-fees', 'other'],
    default: 'water-bills'
  },
  collectedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

revenueSchema.index({ period: 1, month: 1, year: 1 });

export default mongoose.model('Revenue', revenueSchema);