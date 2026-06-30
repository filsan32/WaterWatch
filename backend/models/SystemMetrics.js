import mongoose from 'mongoose';

const systemMetricsSchema = new mongoose.Schema({
  metricType: {
    type: String,
    enum: ['uptime', 'response-time', 'api-calls', 'error-rate', 'user-logins', 'data-exports'],
    required: true
  },
  value: {
    type: Number,
    required: true
  },
  unit: {
    type: String,
    default: 'percent'
  },
  period: {
    type: String,
    enum: ['hourly', 'daily', 'weekly', 'monthly'],
    default: 'daily'
  },
  recordedAt: {
    type: Date,
    default: Date.now
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  }
}, {
  timestamps: true
});

systemMetricsSchema.index({ metricType: 1, recordedAt: -1 });

export default mongoose.model('SystemMetrics', systemMetricsSchema);