import mongoose from 'mongoose';

const performanceLogSchema = new mongoose.Schema({
  action: {
    type: String,
    required: true
  },
  duration: {
    type: Number, // in milliseconds
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  endpoint: String,
  method: String,
  statusCode: Number,
  success: {
    type: Boolean,
    default: true
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  loggedAt: {
    type: Date,
    default: Date.now
  }
});

performanceLogSchema.index({ loggedAt: -1 });
performanceLogSchema.index({ action: 1, loggedAt: -1 });

export default mongoose.model('PerformanceLog', performanceLogSchema);