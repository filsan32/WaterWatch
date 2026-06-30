import mongoose from 'mongoose';

const stationMetricsSchema = new mongoose.Schema({
  stationId: {
    type: String,
    required: true
  },
  stationName: {
    type: String,
    required: true
  },
  capacity: {
    type: Number,
    required: true // in liters
  },
  currentLevel: {
    type: Number,
    default: 0 // percentage
  },
  waterQuality: {
    type: String,
    enum: ['Excellent', 'Good', 'Fair', 'Poor'],
    default: 'Good'
  },
  status: {
    type: String,
    enum: ['operational', 'low', 'maintenance', 'out-of-service'],
    default: 'operational'
  },
  lastRefill: {
    type: Date,
    default: Date.now
  },
  dailyOutput: {
    type: Number,
    default: 0 // liters per day
  },
  consumptionRate: {
    type: Number,
    default: 0 // liters per hour
  },
  recordedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

stationMetricsSchema.index({ stationId: 1, recordedAt: -1 });

export default mongoose.model('StationMetrics', stationMetricsSchema);