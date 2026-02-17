const User = require('../models/User');
const Wishlist = require('../models/Wishlist');
const Transaction = require('../models/Transaction');
const Bill = require('../models/Bill');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

exports.getProfile = catchAsync(async (req, res, next) => {
  const user = await User.findById(req.user.id)
    .select('-__v')
    .populate('wishlist');

  res.status(200).json({
    status: 'success',
    data: { user }
  });
});

exports.updateProfile = catchAsync(async (req, res, next) => {
  const { name, phone, email } = req.body;
  
  const user = await User.findByIdAndUpdate(
    req.user.id,
    { name, phone, email },
    { new: true, runValidators: true }
  ).select('-__v');

  res.status(200).json({
    status: 'success',
    data: { user }
  });
});

exports.updateAvatar = catchAsync(async (req, res, next) => {
  const { avatar } = req.body;

  const user = await User.findByIdAndUpdate(
    req.user.id,
    { avatar },
    { new: true }
  );

  res.status(200).json({
    status: 'success',
    data: { user }
  });
});

exports.getWishlist = catchAsync(async (req, res, next) => {
  let wishlist = await Wishlist.findOne({ user: req.user.id })
    .populate({
      path: 'properties.property',
      populate: { path: 'builder', select: 'companyName' }
    });

  if (!wishlist) {
    wishlist = await Wishlist.create({ user: req.user.id, properties: [] });
  }

  res.status(200).json({
    status: 'success',
    data: { wishlist }
  });
});

exports.addToWishlist = catchAsync(async (req, res, next) => {
  const { propertyId } = req.body;

  let wishlist = await Wishlist.findOne({ user: req.user.id });

  if (!wishlist) {
    wishlist = await Wishlist.create({ 
      user: req.user.id, 
      properties: [{ property: propertyId }] 
    });
  } else {
    const exists = wishlist.properties.some(
      p => p.property.toString() === propertyId
    );

    if (!exists) {
      wishlist.properties.push({ property: propertyId });
      await wishlist.save();
    }
  }

  await wishlist.populate('properties.property');

  res.status(200).json({
    status: 'success',
    data: { wishlist }
  });
});

exports.removeFromWishlist = catchAsync(async (req, res, next) => {
  const { propertyId } = req.params;

  const wishlist = await Wishlist.findOneAndUpdate(
    { user: req.user.id },
    { $pull: { properties: { property: propertyId } } },
    { new: true }
  ).populate('properties.property');

  res.status(200).json({
    status: 'success',
    data: { wishlist }
  });
});

exports.getUserStats = catchAsync(async (req, res, next) => {
  const [transactions, bills, totalCredits] = await Promise.all([
    Transaction.find({ user: req.user.id })
      .sort('-createdAt')
      .limit(10),
    Bill.find({ user: req.user.id })
      .sort('-createdAt')
      .limit(10),
    Transaction.aggregate([
      { $match: { user: req.user._id, status: 'completed' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ])
  ]);

  res.status(200).json({
    status: 'success',
    data: {
      recentTransactions: transactions,
      recentBills: bills,
      totalCredits: totalCredits[0]?.total || 0,
      stats: {
        billsScanned: req.user.billsScanned,
        rewardPoints: req.user.rewardPoints,
        membershipTier: req.user.membershipTier
      }
    }
  });
});

exports.updateNotificationPreferences = catchAsync(async (req, res, next) => {
  const { weeklyStatement, propertyAlerts, marketingUpdates } = req.body;

  const user = await User.findByIdAndUpdate(
    req.user.id,
    {
      notificationPreferences: {
        weeklyStatement,
        propertyAlerts,
        marketingUpdates
      }
    },
    { new: true }
  );

  res.status(200).json({
    status: 'success',
    data: { preferences: user.notificationPreferences }
  });
});