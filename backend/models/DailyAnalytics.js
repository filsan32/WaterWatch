import mongoose from 'mongoose';

const dailyAnalyticsSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    unique: true
  },
  metrics: {
    totalWaterConsumption: {
      type: Number,
      default: 0
    },
    totalRevenue: {
      type: Number,
      default: 0
    },
    activeUsers: {
      type: Number,
      default: 0
    },
    newUsers: {
      type: Number,
      default: 0
    },
    issuesReported: {
      type: Number,
      default: 0
    },
    issuesResolved: {
      type: Number,
      default: 0
    },
    paymentsProcessed: {
      type: Number,
      default: 0
    },
    averageResponseTime: {
      type: Number,
      default: 0
    },
    apiCalls: {
      type: Number,
      default: 0
    },
    errorRate: {
      type: Number,
      default: 0
    }
  },
  topConsumers: [{
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    consumption: Number
  }],
  stationStatus: [{
    stationId: String,
    stationName: String,
    currentLevel: Number,
    status: String
  }]
}, {
  timestamps: true
});

dailyAnalyticsSchema.index({ date: -1 });

export default mongoose.model('DailyAnalytics', dailyAnalyticsSchema);