const express = require('express');
const propertyController = require('../controllers/propertyController');
const { protect, restrictTo } = require('../middleware/authMiddleware');
const { propertyValidation, validate } = require('../middleware/validationMiddleware');

const router = express.Router();

// Public routes
router.get('/', propertyController.getAllProperties);
router.get('/featured', propertyController.getFeaturedProperties);
router.get('/:id', propertyController.getPropertyById);

// Protected routes
router.use(protect);

router.use(restrictTo('builder', 'admin'));

router.post(
  '/',
  propertyValidation,
  validate,
  propertyController.createProperty
);

router
  .route('/:id')
  .patch(propertyController.updateProperty)
  .delete(propertyController.deleteProperty);

router.post('/:id/images', propertyController.uploadPropertyImages);
router.delete('/:id/images/:imageId', propertyController.deletePropertyImage);

router.get('/builder/my-listings', propertyController.getBuilderProperties);

module.exports = router;