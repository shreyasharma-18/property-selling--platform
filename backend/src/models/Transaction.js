const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  property: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Property'
  },
  type: {
    type: String,
    enum: [
      'credit_earned', 'credit_redeemed', 'reward_conversion',
      'referral_bonus', 'milestone_bonus', 'property_investment',
      'dividend_payment'
    ],
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    enum: ['credits', 'usd', 'points'],
    default: 'credits'
  },
  description: {
    type: String,
    required: true
  },
  reference: {
    billId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Bill'
    },
    rewardId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Reward'
    }
  },
  balance: {
    before: Number,
    after: Number
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'cancelled'],
    default: 'completed'
  },
  metadata: mongoose.Schema.Types.Mixed
}, {
  timestamps: true
});

transactionSchema.index({ user: 1, createdAt: -1 });
transactionSchema.index({ type: 1 });

const Transaction = mongoose.model('Transaction', transactionSchema);
module.exports = Transaction;