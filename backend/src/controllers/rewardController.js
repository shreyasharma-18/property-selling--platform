const Transaction = require('../models/Transaction');
const Property = require('../models/Property');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

exports.getPointsHistory = catchAsync(async (req, res, next) => {
  const transactions = await Transaction.find({
    user: req.user.id,
    currency: 'points'
  })
    .sort('-createdAt')
    .limit(50);

  const totalPoints = await Transaction.aggregate([
    { $match: { user: req.user._id, currency: 'points' } },
    { $group: { _id: null, total: { $sum: '$amount' } } }
  ]);

  res.status(200).json({
    status: 'success',
    data: {
      transactions,
      totalPoints: totalPoints[0]?.total || 0
    }
  });
});

exports.getCreditHistory = catchAsync(async (req, res, next) => {
  const transactions = await Transaction.find({
    user: req.user.id,
    currency: 'credits'
  })
    .sort('-createdAt')
    .limit(50);

  const creditSummary = await Transaction.aggregate([
    { $match: { user: req.user._id, currency: 'credits' } },
    {
      $group: {
        _id: '$type',
        total: { $sum: '$amount' },
        count: { $sum: 1 }
      }
    }
  ]);

  res.status(200).json({
    status: 'success',
    data: {
      transactions,
      summary: creditSummary,
      currentBalance: req.user.credits
    }
  });
});

exports.getAvailableRewards = catchAsync(async (req, res, next) => {
  const properties = await Property.find({
    status: 'active',
    'pricing.stakePrice': { $lte: req.user.credits }
  })
    .select('name location city images pricing stakePrice yield.current')
    .limit(10);

  res.status(200).json({
    status: 'success',
    data: { properties }
  });
});

exports.convertPointsToCredits = catchAsync(async (req, res, next) => {
  const { points } = req.body;
  
  if (!points || points <= 0) {
    return next(new AppError('Please provide valid points amount', 400));
  }

  if (req.user.rewardPoints < points) {
    return next(new AppError('Insufficient points balance', 400));
  }

  const credits = Math.floor(points / 10);
  const actualPointsUsed = credits * 10;

  req.user.rewardPoints -= actualPointsUsed;
  req.user.credits += credits;
  await req.user.save();

  const transaction = await Transaction.create({
    user: req.user.id,
    type: 'reward_conversion',
    amount: credits,
    currency: 'credits',
    description: `Converted ${actualPointsUsed} points to credits`,
    balance: {
      before: req.user.credits - credits,
      after: req.user.credits
    }
  });

  res.status(200).json({
    status: 'success',
    data: {
      transaction,
      newBalance: req.user.credits,
      pointsRemaining: req.user.rewardPoints
    }
  });
});

exports.redeemCredits = catchAsync(async (req, res, next) => {
  const { propertyId } = req.params;
  
  const property = await Property.findById(propertyId);

  if (!property) {
    return next(new AppError('No property found with that ID', 404));
  }

  if (property.status !== 'active') {
    return next(new AppError('This property is not available for investment', 400));
  }

  const stakePrice = property.pricing.stakePrice;
  
  if (req.user.credits < stakePrice) {
    return next(new AppError('Insufficient credits balance', 400));
  }

  const existingInvestment = await Transaction.findOne({
    user: req.user.id,
    property: propertyId,
    type: 'property_investment'
  });

  if (existingInvestment) {
    return next(new AppError('You have already invested in this property', 400));
  }

  req.user.credits -= stakePrice;
  await req.user.save();

  property.interestedBuyers.push(req.user.id);
  
  const totalInvested = await Transaction.aggregate([
    { $match: { property: property._id, type: 'property_investment' } },
    { $group: { _id: null, total: { $sum: '$amount' } } }
  ]);

  property.investmentProgress = {
    current: (totalInvested[0]?.total || 0) + stakePrice,
    target: property.pricing.totalValue || stakePrice * 100,
    percentage: Math.min(100, ((totalInvested[0]?.total || 0) + stakePrice) / (property.pricing.totalValue || stakePrice * 100) * 100)
  };
  
  await property.save();

  const transaction = await Transaction.create({
    user: req.user.id,
    property: propertyId,
    type: 'property_investment',
    amount: stakePrice,
    currency: 'credits',
    description: `Invested in ${property.name}`,
    balance: {
      before: req.user.credits + stakePrice,
      after: req.user.credits
    }
  });

  res.status(200).json({
    status: 'success',
    data: {
      transaction,
      property,
      newBalance: req.user.credits
    }
  });
});

exports.getLeaderboard = catchAsync(async (req, res, next) => {
  const leaderboard = await User.find({ active: true })
    .select('name credits rewardPoints membershipTier avatar')
    .sort('-credits')
    .limit(20);

  res.status(200).json({
    status: 'success',
    data: { leaderboard }
  });
});