const express = require('express');
const builderController = require('../controllers/builderController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);
router.use(restrictTo('builder'));

router.get('/dashboard', builderController.getDashboardStats);
router.get('/properties', builderController.getBuilderProperties);
router.get('/investors', builderController.getInvestors);

router
  .route('/profile')
  .get(builderController.getProfile)
  .patch(builderController.updateProfile);

router.patch('/logo', builderController.updateLogo);
router.patch('/settings', builderController.updateSettings);

router.get('/transactions', builderController.getTransactions);
router.get('/payouts', builderController.getPayoutHistory);

router.post('/team', builderController.addTeamMember);
router.delete('/team/:memberId', builderController.removeTeamMember);

module.exports = router;