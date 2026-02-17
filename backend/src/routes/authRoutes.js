const express = require('express');
const authController = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { 
  userSignupValidation, 
  builderSignupValidation, 
  validate 
} = require('../middleware/validationMiddleware');

const router = express.Router();

// User routes
router.post('/user/signup', userSignupValidation, validate, authController.userSignup);
router.post('/user/login', authController.userLogin);

// Builder routes
router.post('/builder/signup', builderSignupValidation, validate, authController.builderSignup);
router.post('/builder/login', authController.builderLogin);

// Get current user
router.get('/me', protect, authController.getMe);

// Common routes
router.post('/forgot-password', authController.forgotPassword);
router.patch('/reset-password/:token', authController.resetPassword);

// Protected routes
router.patch('/update-password', protect, authController.updatePassword);
router.get('/logout', authController.logout);

module.exports = router;