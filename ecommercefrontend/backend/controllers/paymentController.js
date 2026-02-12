const AppError = require('../utils/AppError');
const Order = require('../models/Order');
const crypto = require('crypto');

// @desc    Create Razorpay order (MOCK)
// @route   POST /api/v1/payments/create-order
exports.createRazorpayOrder = async (req, res, next) => {
    try {
        const { amount } = req.body;

        if (!amount || amount <= 0) {
            return next(new AppError('Invalid amount', 400));
        }

        // Mock Razorpay order — simulates Razorpay's create order response
        const mockOrderId = 'order_' + crypto.randomBytes(12).toString('hex');

        res.status(200).json({
            success: true,
            order: {
                id: mockOrderId,
                amount: Math.round(amount * 100), // paise
                currency: 'INR',
                receipt: 'receipt_' + Date.now(),
                status: 'created',
            },
            key: 'rzp_test_mock_key_1234', // mock key for frontend
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Verify Razorpay payment (MOCK)
// @route   POST /api/v1/payments/verify
exports.verifyPayment = async (req, res, next) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;

        // In production: verify signature using HMAC SHA256
        // For mock: accept all payments as successful
        const order = await Order.findById(orderId);
        if (!order) {
            return next(new AppError('Order not found', 404));
        }

        order.paymentInfo = {
            method: 'razorpay',
            status: 'paid',
            transactionId: razorpay_payment_id || 'pay_mock_' + Date.now(),
            razorpayOrderId: razorpay_order_id,
            razorpaySignature: razorpay_signature || 'sig_mock_' + Date.now(),
            paidAt: Date.now(),
        };
        order.orderStatus = 'confirmed';
        await order.save();

        res.status(200).json({ success: true, message: 'Payment verified', order });
    } catch (error) {
        next(error);
    }
};

// @desc    Get payment config
// @route   GET /api/v1/payments/config
exports.getPaymentConfig = async (req, res, next) => {
    res.status(200).json({
        success: true,
        razorpayKeyId: 'rzp_test_mock_key_1234',
        mode: 'mock',
    });
};
