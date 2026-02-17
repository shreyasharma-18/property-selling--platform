const express = require('express');
const userController = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router
  .route('/profile')
  .get(userController.getProfile)
  .patch(userController.updateProfile);

router.patch('/profile/avatar', userController.updateAvatar);

router
  .route('/wishlist')
  .get(userController.getWishlist)
  .post(userController.addToWishlist);

router.delete('/wishlist/:propertyId', userController.removeFromWishlist);

router.get('/stats', userController.getUserStats);

router.patch('/notification-preferences', userController.updateNotificationPreferences);

module.exports = router;