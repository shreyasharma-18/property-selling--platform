const { body, param, query } = require('express-validator');

/**
 * Common validation rules
 */
exports.commonValidators = {
  // ID validation
  id: param('id').isMongoId().withMessage('Invalid ID format'),

  // Pagination
  page: query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  limit: query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),

  // Sort
  sort: query('sort').optional().isString().withMessage('Sort must be a string'),

  // Date range
  dateFrom: query('from').optional().isISO8601().withMessage('Invalid date format'),
  dateTo: query('to').optional().isISO8601().withMessage('Invalid date format'),
};

/**
 * Auth validators
 */
exports.authValidators = {
  // Login validation
  login: [
    body('email').isEmail().withMessage('Please provide a valid email').normalizeEmail(),
    body('password').notEmpty().withMessage('Password is required')
  ],

  // User signup validation
  userSignup: [
    body('name')
      .notEmpty().withMessage('Name is required')
      .isLength({ max: 50 }).withMessage('Name cannot be more than 50 characters')
      .matches(/^[a-zA-Z\s]+$/).withMessage('Name can only contain letters and spaces'),
    
    body('email')
      .isEmail().withMessage('Please provide a valid email')
      .normalizeEmail(),
    
    body('password')
      .isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
      .matches(/^(?=.*[A-Za-z])(?=.*\d)/).withMessage('Password must contain at least one letter and one number')
      .matches(/^(?=.*[!@#$%^&*])/).withMessage('Password must contain at least one special character'),
    
    body('passwordConfirm')
      .custom((value, { req }) => {
        if (value !== req.body.password) {
          throw new Error('Password confirmation does not match password');
        }
        return true;
      }),
    
    body('phone')
      .notEmpty().withMessage('Phone number is required')
      .matches(/^\+?[\d\s-]+$/).withMessage('Invalid phone number format')
  ],

  // Builder signup validation
  builderSignup: [
    body('companyName')
      .notEmpty().withMessage('Company name is required')
      .isLength({ max: 100 }).withMessage('Company name cannot be more than 100 characters'),
    
    body('contactPerson')
      .notEmpty().withMessage('Contact person is required')
      .matches(/^[a-zA-Z\s]+$/).withMessage('Contact person name can only contain letters and spaces'),
    
    body('registrationId')
      .notEmpty().withMessage('Registration ID is required')
      .isAlphanumeric().withMessage('Registration ID must be alphanumeric'),
    
    body('email')
      .isEmail().withMessage('Please provide a valid email')
      .normalizeEmail(),
    
    body('password')
      .isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
      .matches(/^(?=.*[A-Za-z])(?=.*\d)/).withMessage('Password must contain at least one letter and one number'),
    
    body('passwordConfirm')
      .custom((value, { req }) => {
        if (value !== req.body.password) {
          throw new Error('Password confirmation does not match password');
        }
        return true;
      }),
    
    body('phone')
      .notEmpty().withMessage('Phone number is required')
      .matches(/^\+?[\d\s-]+$/).withMessage('Invalid phone number format'),
    
    body('website')
      .optional()
      .isURL().withMessage('Please provide a valid URL')
  ],

  // Password update
  updatePassword: [
    body('passwordCurrent').notEmpty().withMessage('Current password is required'),
    body('password')
      .isLength({ min: 8 }).withMessage('New password must be at least 8 characters'),
    body('passwordConfirm')
      .custom((value, { req }) => {
        if (value !== req.body.password) {
          throw new Error('Password confirmation does not match new password');
        }
        return true;
      })
  ],

  // Forgot password
  forgotPassword: [
    body('email').isEmail().withMessage('Please provide a valid email').normalizeEmail()
  ],

  // Reset password
  resetPassword: [
    param('token').notEmpty().withMessage('Token is required'),
    body('password')
      .isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
    body('passwordConfirm')
      .custom((value, { req }) => {
        if (value !== req.body.password) {
          throw new Error('Password confirmation does not match password');
        }
        return true;
      })
  ]
};

/**
 * User validators
 */
exports.userValidators = {
  // Update profile
  updateProfile: [
    body('name')
      .optional()
      .isLength({ max: 50 }).withMessage('Name cannot be more than 50 characters')
      .matches(/^[a-zA-Z\s]+$/).withMessage('Name can only contain letters and spaces'),
    
    body('email')
      .optional()
      .isEmail().withMessage('Please provide a valid email')
      .normalizeEmail(),
    
    body('phone')
      .optional()
      .matches(/^\+?[\d\s-]+$/).withMessage('Invalid phone number format'),
    
    body('avatar').optional().isURL().withMessage('Avatar must be a valid URL')
  ],

  // Notification preferences
  notificationPreferences: [
    body('weeklyStatement').optional().isBoolean(),
    body('propertyAlerts').optional().isBoolean(),
    body('marketingUpdates').optional().isBoolean()
  ]
};

/**
 * Property validators
 */
exports.propertyValidators = {
  // Create/Update property
  property: [
    body('name')
      .notEmpty().withMessage('Property name is required')
      .isLength({ max: 100 }).withMessage('Property name cannot be more than 100 characters'),
    
    body('description')
      .notEmpty().withMessage('Description is required')
      .isLength({ max: 2000 }).withMessage('Description cannot be more than 2000 characters'),
    
    body('location.city')
      .notEmpty().withMessage('City is required')
      .isLength({ max: 50 }).withMessage('City cannot be more than 50 characters'),
    
    body('location.state')
      .notEmpty().withMessage('State is required')
      .isLength({ max: 50 }).withMessage('State cannot be more than 50 characters'),
    
    body('location.address')
      .optional()
      .isLength({ max: 200 }).withMessage('Address cannot be more than 200 characters'),
    
    body('location.zipCode')
      .optional()
      .matches(/^\d{5}(-\d{4})?$/).withMessage('Invalid zip code format'),
    
    body('propertyType')
      .isIn(['Residential', 'Commercial', 'Vacation Rental', 'Mixed-Use'])
      .withMessage('Invalid property type'),
    
    body('pricing.stakePrice')
      .isNumeric().withMessage('Stake price must be a number')
      .isFloat({ min: 0 }).withMessage('Stake price must be positive'),
    
    body('pricing.stakeLimit')
      .optional()
      .isNumeric().withMessage('Stake limit must be a number')
      .isFloat({ min: 0 }).withMessage('Stake limit must be positive'),
    
    body('specifications.area')
      .optional()
      .isNumeric().withMessage('Area must be a number')
      .isFloat({ min: 0 }).withMessage('Area must be positive'),
    
    body('specifications.yearBuilt')
      .optional()
      .isInt({ min: 1800, max: new Date().getFullYear() })
      .withMessage('Invalid year built'),
    
    body('yield.current')
      .optional()
      .isFloat({ min: 0, max: 100 }).withMessage('Yield must be between 0 and 100'),
    
    body('status')
      .optional()
      .isIn(['draft', 'active', 'sold_out', 'coming_soon'])
      .withMessage('Invalid status'),
    
    body('featured')
      .optional()
      .isBoolean().withMessage('Featured must be a boolean'),
    
    body('amenities')
      .optional()
      .isArray().withMessage('Amenities must be an array')
  ],

  // Property ID
  propertyId: param('id').isMongoId().withMessage('Invalid property ID'),

  // Image upload
  images: [
    body('images')
      .isArray().withMessage('Images must be an array')
      .custom((images) => {
        if (images.length > 10) {
          throw new Error('Cannot upload more than 10 images at once');
        }
        return true;
      })
  ],

  // Image delete
  imageId: param('imageId').notEmpty().withMessage('Image ID is required')
};

/**
 * Bill validators
 */
exports.billValidators = {
  // Create bill
  createBill: [
    body('merchant.name')
      .notEmpty().withMessage('Merchant name is required')
      .isLength({ max: 100 }).withMessage('Merchant name cannot be more than 100 characters'),
    
    body('merchant.category')
      .isIn(['Grocery', 'Utility', 'Dining', 'Transport', 'Shopping', 'Entertainment', 'Other'])
      .withMessage('Invalid category'),
    
    body('merchant.location')
      .optional()
      .isLength({ max: 200 }).withMessage('Location cannot be more than 200 characters'),
    
    body('amount')
      .isNumeric().withMessage('Amount must be a number')
      .isFloat({ min: 0.01 }).withMessage('Amount must be greater than 0'),
    
    body('date')
      .optional()
      .isISO8601().withMessage('Invalid date format')
      .custom((date) => {
        if (new Date(date) > new Date()) {
          throw new Error('Date cannot be in the future');
        }
        return true;
      }),
    
    body('receiptImage')
      .optional()
      .isURL().withMessage('Receipt image must be a valid URL')
  ],

  // Bill status
  status: [
    body('status')
      .isIn(['verified', 'rejected'])
      .withMessage('Invalid status'),
    
    body('rejectionReason')
      .if(body('status').equals('rejected'))
      .notEmpty().withMessage('Rejection reason is required when rejecting a bill')
  ],

  // Bill filters
  billFilters: [
    query('status')
      .optional()
      .isIn(['pending', 'verified', 'rejected', 'processing'])
      .withMessage('Invalid status filter'),
    
    query('category')
      .optional()
      .isIn(['Grocery', 'Utility', 'Dining', 'Transport', 'Shopping', 'Entertainment', 'Other'])
      .withMessage('Invalid category filter'),
    
    query('from').optional().isISO8601().withMessage('Invalid from date'),
    query('to').optional().isISO8601().withMessage('Invalid to date')
  ]
};

/**
 * Reward validators
 */
exports.rewardValidators = {
  // Convert points
  convertPoints: [
    body('points')
      .isInt({ min: 100 }).withMessage('Points must be at least 100')
      .custom((points) => points % 10 === 0).withMessage('Points must be in multiples of 10')
  ],

  // Redeem credits
  redeemCredits: [
    param('propertyId').isMongoId().withMessage('Invalid property ID')
  ]
};

/**
 * Builder validators
 */
exports.builderValidators = {
  // Update profile
  updateProfile: [
    body('companyName')
      .optional()
      .isLength({ max: 100 }).withMessage('Company name cannot be more than 100 characters'),
    
    body('contactPerson')
      .optional()
      .matches(/^[a-zA-Z\s]+$/).withMessage('Contact person name can only contain letters and spaces'),
    
    body('phone')
      .optional()
      .matches(/^\+?[\d\s-]+$/).withMessage('Invalid phone number format'),
    
    body('website')
      .optional()
      .isURL().withMessage('Please provide a valid URL'),
    
    body('businessAddress')
      .optional()
      .isObject().withMessage('Business address must be an object')
  ],

  // Update settings
  settings: [
    body('notificationPreferences')
      .optional()
      .isObject().withMessage('Notification preferences must be an object'),
    
    body('twoFactorEnabled')
      .optional()
      .isBoolean().withMessage('Two factor enabled must be a boolean')
  ],

  // Team member
  teamMember: [
    body('name')
      .notEmpty().withMessage('Team member name is required')
      .matches(/^[a-zA-Z\s]+$/).withMessage('Name can only contain letters and spaces'),
    
    body('email')
      .isEmail().withMessage('Please provide a valid email')
      .normalizeEmail(),
    
    body('role')
      .notEmpty().withMessage('Role is required')
      .isIn(['admin', 'manager', 'viewer'])
      .withMessage('Invalid role')
  ],

  memberId: param('memberId').isMongoId().withMessage('Invalid member ID')
};

/**
 * Wishlist validators
 */
exports.wishlistValidators = {
  // Add to wishlist
  addToWishlist: [
    body('propertyId').isMongoId().withMessage('Invalid property ID')
  ],

  // Update progress
  updateProgress: [
    body('current')
      .optional()
      .isInt({ min: 0 }).withMessage('Current credits must be a positive integer'),
    
    body('target')
      .optional()
      .isInt({ min: 0 }).withMessage('Target credits must be a positive integer')
  ],

  // Add note
  addNote: [
    body('note')
      .isLength({ max: 500 }).withMessage('Note cannot be more than 500 characters')
  ],

  // Reorder
  reorder: [
    body('propertyIds')
      .isArray().withMessage('Property IDs must be an array')
      .custom((ids) => {
        if (ids.length === 0) {
          throw new Error('Property IDs array cannot be empty');
        }
        return true;
      })
  ],

  // Check wishlist
  checkProperty: param('propertyId').isMongoId().withMessage('Invalid property ID')
};

/**
 * Validation result handler
 */
exports.handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const error = new AppError(errors.array()[0].msg, 400);
    return next(error);
  }
  next();
};