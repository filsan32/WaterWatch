// models/IssueReport.js
import mongoose from 'mongoose';

const issueReportSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  issueType: {
    type: String,
    enum: ['broken-pipe', 'no-water', 'dirty-water', 'low-pressure', 'other'],
    required: true
  },
  title: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    required: true
  },
  location: {
    type: String,
    default: ''
  },
  photos: [{
    url: String,
    filename: String
  }],
  status: {
    type: String,
    enum: ['pending', 'approved', 'in-progress', 'resolved', 'rejected'],
    default: 'pending'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  assignedTechnician: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  technicianNotes: String
}, {
  timestamps: true
});

export default mongoose.model('IssueReport', issueReportSchema);