// import mongoose from 'mongoose'

// const notificationSchema = new mongoose.Schema({
//   user: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'User',
//     required: true
//   },
//   type: {
//     type: String,
//     enum: ['issue-update', 'payment-reminder', 'water-quality', 'refill-update', 'system-maintenance', 'bill-generated', 'payment-confirmed'],
//     required: true
//   },
//   title: {
//     type: String,
//     required: true
//   },
//   message: {
//     type: String,
//     required: true
//   },
//   data: {
//     issueId: mongoose.Schema.Types.ObjectId,
//     billId: mongoose.Schema.Types.ObjectId,
//     refillId: mongoose.Schema.Types.ObjectId,
//     stationId: mongoose.Schema.Types.ObjectId
//   },
//   priority: {
//     type: String,
//     enum: ['low', 'medium', 'high'],
//     default: 'medium'
//   },
//   isRead: {
//     type: Boolean,
//     default: false
//   }
// }, {
//   timestamps: true
// })

// export default mongoose.model('Notification', notificationSchema)






// models/Notification.js
import mongoose from 'mongoose'

const notificationSchema = new mongoose.Schema({
  userId: {  // Changed from 'user' to 'userId' for consistency
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['issue-update', 'payment-reminder', 'water-quality', 'payment-confirmed', 'bill-generated', 'water-distribution', 'system-maintenance'],
    default: 'system-maintenance',
   
  
  },
  title: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  data: {
    type: Object,
    default: {}
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  isRead: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
channel: {
  type: String,
  enum: ['push', 'sms', 'email', 'all'],
  default: 'push'
},
sentBy: {
  type: mongoose.Schema.Types.ObjectId,
  ref: 'User'
},
sentAt: {
  type: Date,
  default: Date.now
},
status: {
  type: String,
  enum: ['sent', 'failed', 'pending'],
  default: 'sent'
}
}, {
  timestamps: true
})

export default mongoose.model('Notification', notificationSchema)