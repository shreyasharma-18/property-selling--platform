const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const validator = require('validator');

const builderSchema = new mongoose.Schema({
  companyName: {
    type: String,
    required: [true, 'Please provide company name'],
    trim: true
  },
  contactPerson: {
    type: String,
    required: [true, 'Please provide contact person name']
  },
  registrationId: {
    type: String,
    required: [true, 'Please provide registration ID'],
    unique: true
  },
  email: {
    type: String,
    required: [true, 'Please provide work email'],
    unique: true,
    lowercase: true,
    validate: [validator.isEmail, 'Please provide a valid email']
  },
  phone: {
    type: String,
    required: [true, 'Please provide phone number']
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: 8,
    select: false
  },
  passwordConfirm: {
    type: String,
    required: [true, 'Please confirm your password'],
    validate: {
      validator: function(el) {
        return el === this.password;
      },
      message: 'Passwords are not the same'
    }
  },
  website: String,
  logo: {
    type: String,
    default: ''
  },
  businessAddress: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  trustScore: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  activeListings: {
    type: Number,
    default: 0
  },
  totalInvestors: {
    type: Number,
    default: 0
  },
  totalCredits: {
    type: Number,
    default: 0
  },
  pendingInquiries: {
    type: Number,
    default: 0
  },
  verificationStatus: {
    type: String,
    enum: ['pending', 'verified', 'rejected'],
    default: 'pending'
  },
  teamMembers: [{
    name: String,
    email: String,
    role: String,
    avatar: String
  }],
  notificationPreferences: {
    newInvestment: { type: Boolean, default: true },
    propertyInquiries: { type: Boolean, default: true },
    weeklyReport: { type: Boolean, default: true }
  },
  twoFactorEnabled: {
    type: Boolean,
    default: false
  },
  passwordChangedAt: Date,
  passwordResetToken: String,
  passwordResetExpires: Date,
  active: {
    type: Boolean,
    default: true,
    select: false
  }
}, {
  timestamps: true
});

builderSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  this.password = await bcrypt.hash(this.password, 12);
  this.passwordConfirm = undefined;
  next();
});

builderSchema.pre(/^find/, function(next) {
  this.find({ active: { $ne: false } });
  next();
});

builderSchema.methods.correctPassword = async function(candidatePassword, builderPassword) {
  return await bcrypt.compare(candidatePassword, builderPassword);
};

const Builder = mongoose.model('Builder', builderSchema);
module.exports = Builder;