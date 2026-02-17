const express = require('express');
const billController = require('../controllers/billController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router
  .route('/')
  .get(billController.getUserBills)
  .post(billController.createBill);

router.get('/stats', billController.getBillStats);

router
  .route('/:id')
  .get(billController.getBillById)
  .patch(billController.updateBill)
  .delete(billController.deleteBill);

router.post('/:id/verify', billController.verifyBill);
router.post('/:id/receipt', billController.uploadReceipt);

module.exports = router;