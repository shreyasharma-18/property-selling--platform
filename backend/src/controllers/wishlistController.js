const Wishlist = require('../models/Wishlist');
const Property = require('../models/Property');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

/**
 * Get user's wishlist
 * GET /api/v1/wishlist
 * Private
 */
exports.getWishlist = catchAsync(async (req, res, next) => {
  let wishlist = await Wishlist.findOne({ user: req.user.id })
    .populate({
      path: 'properties.property',
      populate: [
        { path: 'builder', select: 'companyName logo trustScore' },
        { path: 'interestedBuyers', select: 'name' }
      ]
    });

  // Create wishlist if it doesn't exist
  if (!wishlist) {
    wishlist = await Wishlist.create({ 
      user: req.user.id, 
      properties: [] 
    });
  }

  res.status(200).json({
    status: 'success',
    data: {
      wishlist
    }
  });
});

/**
 * Add property to wishlist
 * POST /api/v1/wishlist
 * Private
 */
exports.addToWishlist = catchAsync(async (req, res, next) => {
  const { propertyId } = req.body;

  // Check if property exists
  const property = await Property.findById(propertyId);
  if (!property) {
    return next(new AppError('No property found with that ID', 404));
  }

  let wishlist = await Wishlist.findOne({ user: req.user.id });

  if (!wishlist) {
    // Create new wishlist with the property
    wishlist = await Wishlist.create({
      user: req.user.id,
      properties: [{ 
        property: propertyId,
        addedAt: new Date(),
        creditProgress: {
          current: req.user.credits || 0,
          target: property.pricing?.stakePrice || 0
        }
      }]
    });
  } else {
    // Check if property already exists in wishlist
    const exists = wishlist.properties.some(
      item => item.property.toString() === propertyId
    );

    if (exists) {
      return next(new AppError('Property already in wishlist', 400));
    }

    // Add property to existing wishlist
    wishlist.properties.push({
      property: propertyId,
      addedAt: new Date(),
      creditProgress: {
        current: req.user.credits || 0,
        target: property.pricing?.stakePrice || 0
      }
    });

    await wishlist.save();
  }

  // Populate the property details
  await wishlist.populate({
    path: 'properties.property',
    populate: { path: 'builder', select: 'companyName' }
  });

  res.status(200).json({
    status: 'success',
    data: {
      wishlist
    }
  });
});

/**
 * Remove property from wishlist
 * DELETE /api/v1/wishlist/:propertyId
 * Private
 */
exports.removeFromWishlist = catchAsync(async (req, res, next) => {
  const { propertyId } = req.params;

  const wishlist = await Wishlist.findOneAndUpdate(
    { user: req.user.id },
    { 
      $pull: { 
        properties: { property: propertyId } 
      } 
    },
    { new: true }
  ).populate({
    path: 'properties.property',
    populate: { path: 'builder', select: 'companyName' }
  });

  if (!wishlist) {
    return next(new AppError('Wishlist not found', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      wishlist
    }
  });
});

/**
 * Check if property is in wishlist
 * GET /api/v1/wishlist/check/:propertyId
 * Private
 */
exports.checkWishlist = catchAsync(async (req, res, next) => {
  const { propertyId } = req.params;

  const wishlist = await Wishlist.findOne({ 
    user: req.user.id,
    'properties.property': propertyId
  });

  const isInWishlist = !!wishlist;

  res.status(200).json({
    status: 'success',
    data: {
      isInWishlist
    }
  });
});

/**
 * Update credit progress for a property in wishlist
 * PATCH /api/v1/wishlist/:propertyId/progress
 * Private
 */
exports.updateProgress = catchAsync(async (req, res, next) => {
  const { propertyId } = req.params;
  const { current, target } = req.body;

  const wishlist = await Wishlist.findOne({ 
    user: req.user.id,
    'properties.property': propertyId
  });

  if (!wishlist) {
    return next(new AppError('Property not found in wishlist', 404));
  }

  // Find and update the specific property's progress
  const propertyIndex = wishlist.properties.findIndex(
    item => item.property.toString() === propertyId
  );

  if (propertyIndex === -1) {
    return next(new AppError('Property not found in wishlist', 404));
  }

  wishlist.properties[propertyIndex].creditProgress = {
    current: current || wishlist.properties[propertyIndex].creditProgress?.current || 0,
    target: target || wishlist.properties[propertyIndex].creditProgress?.target || 0
  };

  await wishlist.save();

  res.status(200).json({
    status: 'success',
    data: {
      progress: wishlist.properties[propertyIndex].creditProgress
    }
  });
});

/**
 * Get wishlist statistics
 * GET /api/v1/wishlist/stats
 * Private
 */
exports.getWishlistStats = catchAsync(async (req, res, next) => {
  const wishlist = await Wishlist.findOne({ user: req.user.id })
    .populate('properties.property', 'pricing.stakePrice');

  if (!wishlist || wishlist.properties.length === 0) {
    return res.status(200).json({
      status: 'success',
      data: {
        totalProperties: 0,
        totalRequiredCredits: 0,
        averageProgress: 0,
        readyToClaim: 0
      }
    });
  }

  const stats = wishlist.properties.reduce((acc, item) => {
    const stakePrice = item.property?.pricing?.stakePrice || 0;
    const currentCredits = item.creditProgress?.current || 0;
    
    acc.totalProperties += 1;
    acc.totalRequiredCredits += stakePrice;
    if (currentCredits >= stakePrice) {
      acc.readyToClaim += 1;
    }
    acc.totalProgress += stakePrice > 0 ? (currentCredits / stakePrice) * 100 : 0;
    
    return acc;
  }, {
    totalProperties: 0,
    totalRequiredCredits: 0,
    readyToClaim: 0,
    totalProgress: 0
  });

  stats.averageProgress = stats.totalProperties > 0 
    ? stats.totalProgress / stats.totalProperties 
    : 0;

  res.status(200).json({
    status: 'success',
    data: stats
  });
});

/**
 * Clear entire wishlist
 * DELETE /api/v1/wishlist/clear
 * Private
 */
exports.clearWishlist = catchAsync(async (req, res, next) => {
  const wishlist = await Wishlist.findOneAndUpdate(
    { user: req.user.id },
    { $set: { properties: [] } },
    { new: true }
  );

  if (!wishlist) {
    return next(new AppError('Wishlist not found', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      wishlist
    }
  });
});

/**
 * Add note to wishlist property
 * PATCH /api/v1/wishlist/:propertyId/note
 * Private
 */
exports.addNote = catchAsync(async (req, res, next) => {
  const { propertyId } = req.params;
  const { note } = req.body;

  const wishlist = await Wishlist.findOne({ 
    user: req.user.id,
    'properties.property': propertyId
  });

  if (!wishlist) {
    return next(new AppError('Property not found in wishlist', 404));
  }

  const propertyIndex = wishlist.properties.findIndex(
    item => item.property.toString() === propertyId
  );

  wishlist.properties[propertyIndex].notes = note;
  await wishlist.save();

  res.status(200).json({
    status: 'success',
    data: {
      note: wishlist.properties[propertyIndex].notes
    }
  });
});

/**
 * Reorder wishlist properties
 * PATCH /api/v1/wishlist/reorder
 * Private
 */
exports.reorderWishlist = catchAsync(async (req, res, next) => {
  const { propertyIds } = req.body; // Array of property IDs in new order

  const wishlist = await Wishlist.findOne({ user: req.user.id });

  if (!wishlist) {
    return next(new AppError('Wishlist not found', 404));
  }

  // Create a map of existing properties
  const propertyMap = new Map();
  wishlist.properties.forEach(item => {
    propertyMap.set(item.property.toString(), item);
  });

  // Reorder based on provided IDs
  const reorderedProperties = [];
  for (const id of propertyIds) {
    const existingItem = propertyMap.get(id);
    if (existingItem) {
      reorderedProperties.push(existingItem);
    }
  }

  // Add any remaining properties not in the order list
  wishlist.properties.forEach(item => {
    if (!propertyIds.includes(item.property.toString())) {
      reorderedProperties.push(item);
    }
  });

  wishlist.properties = reorderedProperties;
  await wishlist.save();

  res.status(200).json({
    status: 'success',
    data: {
      wishlist
    }
  });
});

/**
 * Get similar properties based on wishlist
 * GET /api/v1/wishlist/similar
 * Private
 */
exports.getSimilarProperties = catchAsync(async (req, res, next) => {
  const wishlist = await Wishlist.findOne({ user: req.user.id })
    .populate('properties.property', 'propertyType location.city amenities');

  if (!wishlist || wishlist.properties.length === 0) {
    return res.status(200).json({
      status: 'success',
      data: { properties: [] }
    });
  }

  // Extract preferences from wishlist
  const propertyTypes = [...new Set(
    wishlist.properties
      .map(item => item.property?.propertyType)
      .filter(Boolean)
  )];

  const cities = [...new Set(
    wishlist.properties
      .map(item => item.property?.location?.city)
      .filter(Boolean)
  )];

  // Find similar properties
  const similarProperties = await Property.find({
    _id: { $nin: wishlist.properties.map(item => item.property._id) },
    status: 'active',
    $or: [
      { propertyType: { $in: propertyTypes } },
      { 'location.city': { $in: cities } }
    ]
  })
    .limit(10)
    .populate('builder', 'companyName trustScore');

  res.status(200).json({
    status: 'success',
    data: {
      properties: similarProperties
    }
  });
});