const { promisify } = require('util');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Builder = require('../models/Builder');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

exports.protect = catchAsync(async (req, res, next) => {
  let token;
  
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next(new AppError('You are not logged in! Please log in to get access.', 401));
  }

  const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);

  let currentUser;
  
  if (decoded.role === 'builder') {
    currentUser = await Builder.findById(decoded.id);
  } else {
    currentUser = await User.findById(decoded.id);
  }

  if (!currentUser) {
    return next(new AppError('The user belonging to this token no longer exists.', 401));
  }

  if (decoded.role !== 'builder' && currentUser.changedPasswordAfter) {
    if (currentUser.changedPasswordAfter(decoded.iat)) {
      return next(new AppError('User recently changed password! Please log in again.', 401));
    }
  }

  req.user = currentUser;
  req.userRole = decoded.role;
  next();
});

exports.restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.userRole)) {
      return next(new AppError('You do not have permission to perform this action', 403));
    }
    next();
  };
};

exports.protectBuilder = catchAsync(async (req, res, next) => {
  let token;
  
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next(new AppError('You are not logged in! Please log in to get access.', 401));
  }

  const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);

  if (decoded.role !== 'builder') {
    return next(new AppError('This route is only for builders.', 403));
  }

  const currentBuilder = await Builder.findById(decoded.id);

  if (!currentBuilder) {
    return next(new AppError('The builder belonging to this token no longer exists.', 401));
  }

  req.builder = currentBuilder;
  next();
});