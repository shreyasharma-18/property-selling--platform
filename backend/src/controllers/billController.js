const Bill = require('../models/Bill');
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

const calculatePoints = (amount, category, userTier) => {
  let multiplier = 1;
  
  const categoryMultipliers = {
    'Utility': 2,
    'Grocery': 1.5,
    'Dining': 1.2,
    'Transport': 1.3,
    'Shopping': 1,
    'Entertainment': 1.1,
    'Other': 1
  };

  const tierMultipliers = {
    'Silver': 1,
    'Gold': 1.2,
    'Platinum': 1.5,
    'Pro': 2
  };

  multiplier = (categoryMultipliers[category] || 1) * (tierMultipliers[userTier] || 1);
  
  const points = Math.floor(amount * 10 * multiplier);
  const creditValue = points / 10;
  
  return { points, creditValue, multiplier };
};

exports.createBill = catchAsync(async (req, res, next) => {
  const { merchant, amount, date, category, receiptImage } = req.body;

  const user = await User.findById(req.user.id);
  
  const { points, creditValue, multiplier } = calculatePoints(
    amount, 
    category, 
    user.membershipTier
  );

  const bill = await Bill.create({
    user: req.user.id,
    merchant: {
      name: merchant.name,
      category,
      location: merchant.location
    },
    amount,
    date: date || new Date(),
    receiptImage,
    pointsEarned: points,
    creditValue,
    multiplier,
    status: 'pending',
    metadata: {
      ocrData: req.body.ocrData,
      extractedText: req.body.extractedText,
      confidence: req.body.confidence
    }
  });

  res.status(201).json({
    status: 'success',
    data: { bill }
  });
});

exports.getUserBills = catchAsync(async (req, res, next) => {
  const { status, category, from, to } = req.query;
  
  let query = { user: req.user.id };
  
  if (status) query.status = status;
  if (category) query['merchant.category'] = category;
  if (from || to) {
    query.date = {};
    if (from) query.date.$gte = new Date(from);
    if (to) query.date.$lte = new Date(to);
  }

  const bills = await Bill.find(query).sort('-date');

  res.status(200).json({
    status: 'success',
    results: bills.length,
    data: { bills }
  });
});

exports.getBillById = catchAsync(async (req, res, next) => {
  const bill = await Bill.findById(req.params.id);

  if (!bill) {
    return next(new AppError('No bill found with that ID', 404));
  }

  if (bill.user.toString() !== req.user.id) {
    return next(new AppError('You do not have permission to view this bill', 403));
  }

  res.status(200).json({
    status: 'success',
    data: { bill }
  });
});

exports.updateBill = catchAsync(async (req, res, next) => {
  const bill = await Bill.findById(req.params.id);

  if (!bill) {
    return next(new AppError('No bill found with that ID', 404));
  }

  if (bill.user.toString() !== req.user.id) {
    return next(new AppError('You do not have permission to update this bill', 403));
  }

  if (bill.status !== 'pending') {
    return next(new AppError('Cannot update a bill that is already processed', 400));
  }

  const updatedBill = await Bill.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  res.status(200).json({
    status: 'success',
    data: { bill: updatedBill }
  });
});

exports.deleteBill = catchAsync(async (req, res, next) => {
  const bill = await Bill.findById(req.params.id);

  if (!bill) {
    return next(new AppError('No bill found with that ID', 404));
  }

  if (bill.user.toString() !== req.user.id) {
    return next(new AppError('You do not have permission to delete this bill', 403));
  }

  await Bill.findByIdAndDelete(req.params.id);

  res.status(204).json({
    status: 'success',
    data: null
  });
});

exports.verifyBill = catchAsync(async (req, res, next) => {
  const { status, rejectionReason } = req.body;
  
  const bill = await Bill.findById(req.params.id);

  if (!bill) {
    return next(new AppError('No bill found with that ID', 404));
  }

  if (bill.status !== 'pending') {
    return next(new AppError('This bill has already been processed', 400));
  }

  bill.status = status;
  bill.processedBy = 'manual';

  if (status === 'verified') {
    const user = await User.findById(bill.user);
    user.credits += bill.creditValue;
    user.rewardPoints += bill.pointsEarned;
    user.billsScanned += 1;
    await user.save();

    await Transaction.create({
      user: bill.user,
      type: 'credit_earned',
      amount: bill.creditValue,
      currency: 'credits',
      description: `Bill scan - ${bill.merchant.name}`,
      reference: { billId: bill._id },
      balance: {
        before: user.credits - bill.creditValue,
        after: user.credits
      }
    });
  } else if (status === 'rejected') {
    bill.rejectionReason = rejectionReason;
  }

  await bill.save();

  res.status(200).json({
    status: 'success',
    data: { bill }
  });
});

exports.uploadReceipt = catchAsync(async (req, res, next) => {
  const bill = await Bill.findById(req.params.id);

  if (!bill) {
    return next(new AppError('No bill found with that ID', 404));
  }

  if (bill.user.toString() !== req.user.id) {
    return next(new AppError('You do not have permission to update this bill', 403));
  }

  const { receiptImage } = req.body;

  bill.receiptImage = receiptImage;
  await bill.save();

  res.status(200).json({
    status: 'success',
    data: { bill }
  });
});

exports.getBillStats = catchAsync(async (req, res, next) => {
  const stats = await Bill.aggregate([
    { $match: { user: req.user._id } },
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
        totalAmount: { $sum: '$amount' },
        totalPoints: { $sum: '$pointsEarned' },
        totalCredits: { $sum: '$creditValue' }
      }
    }
  ]);

  const monthlyStats = await Bill.aggregate([
    { $match: { user: req.user._id, status: 'verified' } },
    {
      $group: {
        _id: { $month: '$date' },
        count: { $sum: 1 },
        totalCredits: { $sum: '$creditValue' }
      }
    },
    { $sort: { '_id': 1 } }
  ]);

  res.status(200).json({
    status: 'success',
    data: {
      summary: stats,
      monthlyBreakdown: monthlyStats
    }
  });
});