const express = require('express');
const router = express.Router();
const {
    createRazorpayOrder,
    verifyPayment,
    getPaymentConfig,
} = require('../controllers/paymentController');
const { protect } = require('../middlewares/auth');

router.get('/config', getPaymentConfig);
router.post('/create-order', protect, createRazorpayOrder);
router.post('/verify', protect, verifyPayment);

module.exports = router;
