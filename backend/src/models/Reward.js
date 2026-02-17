const mongoose = require('mongoose');

const rewardSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide reward name'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide reward description']
  },
  type: {
    type: String,
    enum: [
      'points_multiplier',
      'credit_bonus',
      'property_discount',
      'fee_waiver',
      'exclusive_access',
      'partner_reward'
    ],
    required: true
  },
  pointsCost: {
    type: Number,
    required: [true, 'Please provide points cost'],
    min: 0
  },
  creditValue: {
    type: Number,
    default: 0
  },
  multiplierValue: {
    type: Number,
    default: 1,
    min: 1,
    max: 5
  },
  discountPercentage: {
    type: Number,
    min: 0,
    max: 100
  },
  tier: {
    type: String,
    enum: ['Silver', 'Gold', 'Platinum', 'Pro', 'All'],
    default: 'All'
  },
  category: {
    type: String,
    enum: ['Utility', 'Grocery', 'Dining', 'Transport', 'Shopping', 'Entertainment', 'All'],
    default: 'All'
  },
  image: {
    url: String,
    publicId: String
  },
  partner: {
    name: String,
    logo: String,
    website: String
  },
  validityPeriod: {
    start: Date,
    end: Date
  },
  usageLimit: {
    perUser: { type: Number, default: 1 },
    total: { type: Number, default: null }
  },
  usedCount: {
    type: Number,
    default: 0
  },
  terms: [String],
  isActive: {
    type: Boolean,
    default: true
  },
  featured: {
    type: Boolean,
    default: false
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Index for faster queries
rewardSchema.index({ isActive: 1, featured: 1 });
rewardSchema.index({ tier: 1, category: 1 });
rewardSchema.index({ pointsCost: 1 });

// Virtual for checking if reward is available
rewardSchema.virtual('isAvailable').get(function() {
  const now = new Date();
  
  // Check validity period
  if (this.validityPeriod?.start && this.validityPeriod.start > now) return false;
  if (this.validityPeriod?.end && this.validityPeriod.end < now) return false;
  
  // Check total usage limit
  if (this.usageLimit?.total && this.usedCount >= this.usageLimit.total) return false;
  
  return this.isActive;
});

// Method to check if user can redeem
rewardSchema.methods.canUserRedeem = function(user) {
  // Check tier
  if (this.tier !== 'All' && user.membershipTier !== this.tier) {
    return { allowed: false, reason: 'Tier not eligible' };
  }
  
  // Check if already redeemed by user (would need a UserReward model for this)
  // This is a placeholder - implement with UserReward model
  return { allowed: true };
};

// Method to calculate discounted price
rewardSchema.methods.getDiscountedPrice = function(originalPrice) {
  if (!this.discountPercentage) return originalPrice;
  return originalPrice * (1 - this.discountPercentage / 100);
};

const Reward = mongoose.model('Reward', rewardSchema);
module.exports = Reward;

// UserReward model for tracking redemptions
const userRewardSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  reward: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Reward',
    required: true
  },
  pointsSpent: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'used', 'expired'],
    default: 'active'
  },
  redeemedAt: {
    type: Date,
    default: Date.now
  },
  expiresAt: Date,
  usedAt: Date,
  metadata: mongoose.Schema.Types.Mixed
}, {
  timestamps: true
});

userRewardSchema.index({ user: 1, status: 1 });
userRewardSchema.index({ reward: 1 });
userRewardSchema.index({ expiresAt: 1 });

const UserReward = mongoose.model('UserReward', userRewardSchema);
module.exports.UserReward = UserReward;