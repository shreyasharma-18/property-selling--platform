const Builder = require('../models/Builder');
const Property = require('../models/Property');
const Transaction = require('../models/Transaction');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

exports.getDashboardStats = catchAsync(async (req, res, next) => {
  const [properties, investors, credits, inquiries] = await Promise.all([
    Property.countDocuments({ builder: req.user.id }),
    Transaction.distinct('user', { 
      property: { $in: await Property.find({ builder: req.user.id }).distinct('_id') }
    }),
    Transaction.aggregate([
      { 
        $match: { 
          property: { $in: await Property.find({ builder: req.user.id }).distinct('_id') }
        }
      },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]),
    Transaction.countDocuments({ 
      property: { $in: await Property.find({ builder: req.user.id }).distinct('_id') },
      status: 'pending'
    })
  ]);

  res.status(200).json({
    status: 'success',
    data: {
      stats: {
        activeListings: properties,
        totalInvestors: investors.length,
        totalCredits: credits[0]?.total || 0,
        pendingInquiries: inquiries
      }
    }
  });
});

exports.getBuilderProperties = catchAsync(async (req, res, next) => {
  const properties = await Property.find({ builder: req.user.id })
    .select('name location city pricing stakePrice investmentProgress status images');

  res.status(200).json({
    status: 'success',
    results: properties.length,
    data: { properties }
  });
});

exports.getInvestors = catchAsync(async (req, res, next) => {
  const propertyIds = await Property.find({ builder: req.user.id }).distinct('_id');
  
  const investors = await Transaction.aggregate([
    { $match: { property: { $in: propertyIds } } },
    { $group: { 
        _id: '$user',
        totalInvested: { $sum: '$amount' },
        properties: { $addToSet: '$property' },
        firstInvestment: { $min: '$createdAt' }
      }
    },
    { $sort: { totalInvested: -1 } },
    { $limit: 50 }
  ]);

  const populatedInvestors = await User.populate(investors, {
    path: '_id',
    select: 'name email avatar membershipTier'
  });

  res.status(200).json({
    status: 'success',
    data: { investors: populatedInvestors }
  });
});

exports.getProfile = catchAsync(async (req, res, next) => {
  const builder = await Builder.findById(req.user.id)
    .select('-__v -password');

  res.status(200).json({
    status: 'success',
    data: { builder }
  });
});

exports.updateProfile = catchAsync(async (req, res, next) => {
  const { companyName, contactPerson, phone, website, businessAddress } = req.body;

  const builder = await Builder.findByIdAndUpdate(
    req.user.id,
    { companyName, contactPerson, phone, website, businessAddress },
    { new: true, runValidators: true }
  ).select('-__v -password');

  res.status(200).json({
    status: 'success',
    data: { builder }
  });
});

exports.updateLogo = catchAsync(async (req, res, next) => {
  const { logo } = req.body;

  const builder = await Builder.findByIdAndUpdate(
    req.user.id,
    { logo },
    { new: true }
  );

  res.status(200).json({
    status: 'success',
    data: { logo: builder.logo }
  });
});

exports.updateSettings = catchAsync(async (req, res, next) => {
  const { notificationPreferences, twoFactorEnabled } = req.body;

  const builder = await Builder.findByIdAndUpdate(
    req.user.id,
    { notificationPreferences, twoFactorEnabled },
    { new: true }
  );

  res.status(200).json({
    status: 'success',
    data: { settings: builder }
  });
});

exports.getTransactions = catchAsync(async (req, res, next) => {
  const propertyIds = await Property.find({ builder: req.user.id }).distinct('_id');
  
  const transactions = await Transaction.find({ property: { $in: propertyIds } })
    .sort('-createdAt')
    .populate('user', 'name email avatar')
    .populate('property', 'name location city');

  res.status(200).json({
    status: 'success',
    results: transactions.length,
    data: { transactions }
  });
});

exports.getPayoutHistory = catchAsync(async (req, res, next) => {
  res.status(200).json({
    status: 'success',
    data: { payouts: [] }
  });
});

exports.addTeamMember = catchAsync(async (req, res, next) => {
  const { name, email, role } = req.body;

  const builder = await Builder.findById(req.user.id);
  
  builder.teamMembers.push({ name, email, role });
  await builder.save();

  res.status(201).json({
    status: 'success',
    data: { teamMember: builder.teamMembers[builder.teamMembers.length - 1] }
  });
});

exports.removeTeamMember = catchAsync(async (req, res, next) => {
  const { memberId } = req.params;

  const builder = await Builder.findByIdAndUpdate(
    req.user.id,
    { $pull: { teamMembers: { _id: memberId } } },
    { new: true }
  );

  res.status(200).json({
    status: 'success',
    data: { teamMembers: builder.teamMembers }
  });
});