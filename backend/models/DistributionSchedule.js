import mongoose from 'mongoose';

const distributionScheduleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  target: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  stations: [{
    type: String
  }],
  assignedTanker: {
    type: String,
    required: true
  },
  estimatedDuration: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['planned', 'scheduled', 'in-progress', 'completed', 'cancelled'],
    default: 'planned'
  },
  notified: {
    type: Boolean,
    default: false
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('DistributionSchedule', distributionScheduleSchema);