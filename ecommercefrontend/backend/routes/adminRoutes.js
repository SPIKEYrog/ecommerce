const express = require('express');
const router = express.Router();
const { getDashboardStats, getSellerStats } = require('../controllers/adminController');
const { protect, authorize } = require('../middlewares/auth');

router.get('/dashboard', protect, authorize('admin'), getDashboardStats);
router.get('/seller-stats', protect, authorize('seller', 'admin'), getSellerStats);

module.exports = router;
