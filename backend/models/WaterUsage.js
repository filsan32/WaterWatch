import mongoose from 'mongoose';

const waterUsageSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  accountNumber: {
    type: String,
    required: true
  },
  consumption: {
    type: Number,
    required: true, // in cubic meters (m³)
    default: 0
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  period: {
    type: String,
    enum: ['daily', 'weekly', 'monthly', 'yearly'],
    required: true
  },
  meterReading: {
    previous: Number,
    current: Number
  },
  cost: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index for faster queries
waterUsageSchema.index({ userId: 1, date: -1 });
waterUsageSchema.index({ period: 1, date: -1 });

export default mongoose.model('WaterUsage', waterUsageSchema);