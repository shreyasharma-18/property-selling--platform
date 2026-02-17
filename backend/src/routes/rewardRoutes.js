const express = require('express');
const rewardController = require('../controllers/rewardController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.get('/points-history', rewardController.getPointsHistory);
router.get('/credit-history', rewardController.getCreditHistory);
router.get('/available-rewards', rewardController.getAvailableRewards);

router.post('/convert-points', rewardController.convertPointsToCredits);
router.post('/redeem/:propertyId', rewardController.redeemCredits);

router.get('/leaderboard', rewardController.getLeaderboard);

module.exports = router;