const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide property name'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide property description']
  },
  location: {
    address: String,
    city: {
      type: String,
      required: [true, 'Please provide city']
    },
    state: {
      type: String,
      required: [true, 'Please provide state']
    },
    zipCode: String,
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  propertyType: {
    type: String,
    enum: ['Residential', 'Commercial', 'Vacation Rental', 'Mixed-Use'],
    required: true
  },
  specifications: {
    bedrooms: String,
    bathrooms: String,
    area: Number,
    yearBuilt: Number,
    zoning: String,
    ceilingHeight: String,
    lotSize: String,
    hoaFees: Number
  },
  amenities: [{
    type: String,
    enum: [
      'Ultra-Fast WiFi', 'Modern Gym', 'Infinity Pool', 
      'EV Charging', '24/7 Security', 'Solar Ready',
      'Rooftop Deck', 'Pet Friendly', 'Smart Home',
      'Concierge', 'Spa', 'Tennis Court'
    ]
  }],
  images: [{
    url: String,
    publicId: String,
    isPrimary: { type: Boolean, default: false }
  }],
  videos: [String],
  builder: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Builder',
    required: true
  },
  pricing: {
    stakePrice: {
      type: Number,
      required: [true, 'Please provide stake price in credits']
    },
    stakeLimit: Number,
    totalValue: Number,
    minInvestment: Number
  },
  yield: {
    current: {
      type: Number,
      default: 0
    },
    projected5Y: Number,
    historical: [{
      year: Number,
      value: Number
    }]
  },
  investmentProgress: {
    current: { type: Number, default: 0 },
    target: { type: Number, default: 0 },
    percentage: { type: Number, default: 0 }
  },
  status: {
    type: String,
    enum: ['draft', 'active', 'sold_out', 'coming_soon'],
    default: 'draft'
  },
  tags: [String],
  featured: {
    type: Boolean,
    default: false
  },
  views: {
    type: Number,
    default: 0
  },
  interestedBuyers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

propertySchema.virtual('fullAddress').get(function() {
  return `${this.location.address || ''}, ${this.location.city}, ${this.location.state} ${this.location.zipCode || ''}`;
});

propertySchema.index({ 'location.city': 1, 'location.state': 1 });
propertySchema.index({ 'pricing.stakePrice': 1 });
propertySchema.index({ status: 1 });

const Property = mongoose.model('Property', propertySchema);
module.exports = Property;