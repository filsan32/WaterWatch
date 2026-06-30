import mongoose from 'mongoose'

const waterStationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      required: true
    },
    address: String,
    area: String
  },
  capacity: {
    type: Number,
    required: true
  },
  currentLevel: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['operational', 'maintenance', 'out-of-service', 'low'],
    default: 'operational'
  },
  waterQuality: {
    pH: Number,
    turbidity: Number,
    contamination: Number,
    lastTested: Date,
    status: {
      type: String,
      enum: ['excellent', 'good', 'fair', 'poor'],
      default: 'good'
    }
  },
  lastRefill: Date
}, {
  timestamps: true
})

waterStationSchema.index({ location: '2dsphere' })

export default mongoose.model('WaterStation', waterStationSchema)