const mongoose = require('mongoose');

const billSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  merchant: {
    name: {
      type: String,
      required: true
    },
    category: {
      type: String,
      enum: ['Grocery', 'Utility', 'Dining', 'Transport', 'Shopping', 'Entertainment', 'Other'],
      required: true
    },
    location: String
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  date: {
    type: Date,
    required: true
  },
  receiptImage: {
    url: String,
    publicId: String
  },
  pointsEarned: {
    type: Number,
    default: 0
  },
  creditValue: {
    type: Number,
    default: 0
  },
  multiplier: {
    type: Number,
    default: 1
  },
  status: {
    type: String,
    enum: ['pending', 'verified', 'rejected', 'processing'],
    default: 'pending'
  },
  rejectionReason: String,
  processedBy: {
    type: String,
    enum: ['system', 'manual'],
    default: 'system'
  },
  metadata: {
    ocrData: mongoose.Schema.Types.Mixed,
    extractedText: String,
    confidence: Number
  }
}, {
  timestamps: true
});

billSchema.index({ user: 1, date: -1 });
billSchema.index({ status: 1 });

const Bill = mongoose.model('Bill', billSchema);
module.exports = Bill;