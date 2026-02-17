const express = require('express');
const wishlistController = require('../controllers/wishlistController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// All wishlist routes are protected
router.use(protect);

// Main wishlist routes
router.route('/')
  .get(wishlistController.getWishlist)
  .post(wishlistController.addToWishlist)
  .delete(wishlistController.clearWishlist);

// Stats and similar properties
router.get('/stats', wishlistController.getWishlistStats);
router.get('/similar', wishlistController.getSimilarProperties);

// Reorder wishlist
router.patch('/reorder', wishlistController.reorderWishlist);

// Individual property routes
router.route('/:propertyId')
  .delete(wishlistController.removeFromWishlist);

router.get('/check/:propertyId', wishlistController.checkWishlist);
router.patch('/:propertyId/progress', wishlistController.updateProgress);
router.patch('/:propertyId/note', wishlistController.addNote);

module.exports = router;