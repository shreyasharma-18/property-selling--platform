const Property = require('../models/Property');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');
const APIFeatures = require('../utils/apiFeatures');

exports.getAllProperties = catchAsync(async (req, res, next) => {
  const features = new APIFeatures(Property.find({ status: 'active' }), req.query)
    .filter()
    .sort()
    .limitFields()
    .paginate();

  const properties = await features.query.populate('builder', 'companyName trustScore');

  res.status(200).json({
    status: 'success',
    results: properties.length,
    data: { properties }
  });
});

exports.getFeaturedProperties = catchAsync(async (req, res, next) => {
  const properties = await Property.find({ 
    featured: true, 
    status: 'active' 
  })
    .limit(6)
    .populate('builder', 'companyName');

  res.status(200).json({
    status: 'success',
    data: { properties }
  });
});

exports.getPropertyById = catchAsync(async (req, res, next) => {
  const property = await Property.findById(req.params.id)
    .populate('builder', 'companyName email phone website logo trustScore')
    .populate('interestedBuyers', 'name email');

  if (!property) {
    return next(new AppError('No property found with that ID', 404));
  }

  property.views += 1;
  await property.save({ validateBeforeSave: false });

  res.status(200).json({
    status: 'success',
    data: { property }
  });
});

exports.createProperty = catchAsync(async (req, res, next) => {
  const propertyData = {
    ...req.body,
    builder: req.user.id
  };

  const property = await Property.create(propertyData);

  res.status(201).json({
    status: 'success',
    data: { property }
  });
});

exports.updateProperty = catchAsync(async (req, res, next) => {
  const property = await Property.findById(req.params.id);

  if (!property) {
    return next(new AppError('No property found with that ID', 404));
  }

  if (property.builder.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(new AppError('You do not have permission to update this property', 403));
  }

  const updatedProperty = await Property.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  res.status(200).json({
    status: 'success',
    data: { property: updatedProperty }
  });
});

exports.deleteProperty = catchAsync(async (req, res, next) => {
  const property = await Property.findById(req.params.id);

  if (!property) {
    return next(new AppError('No property found with that ID', 404));
  }

  if (property.builder.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(new AppError('You do not have permission to delete this property', 403));
  }

  await Property.findByIdAndDelete(req.params.id);

  res.status(204).json({
    status: 'success',
    data: null
  });
});

exports.uploadPropertyImages = catchAsync(async (req, res, next) => {
  const property = await Property.findById(req.params.id);

  if (!property) {
    return next(new AppError('No property found with that ID', 404));
  }

  if (property.builder.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(new AppError('You do not have permission to update this property', 403));
  }

  const { images } = req.body;

  property.images.push(...images);
  await property.save();

  res.status(200).json({
    status: 'success',
    data: { property }
  });
});

exports.deletePropertyImage = catchAsync(async (req, res, next) => {
  const property = await Property.findById(req.params.id);

  if (!property) {
    return next(new AppError('No property found with that ID', 404));
  }

  if (property.builder.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(new AppError('You do not have permission to update this property', 403));
  }

  property.images = property.images.filter(
    img => img.publicId !== req.params.imageId
  );
  await property.save();

  res.status(200).json({
    status: 'success',
    data: { property }
  });
});

exports.getBuilderProperties = catchAsync(async (req, res, next) => {
  const properties = await Property.find({ builder: req.user.id });

  res.status(200).json({
    status: 'success',
    results: properties.length,
    data: { properties }
  });
});