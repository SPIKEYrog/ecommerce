const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

// @desc    Get admin dashboard stats
// @route   GET /api/v1/admin/dashboard
exports.getDashboardStats = async (req, res, next) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalProducts = await Product.countDocuments();
        const totalOrders = await Order.countDocuments();

        const revenue = await Order.aggregate([
            { $match: { 'paymentInfo.status': 'paid' } },
            { $group: { _id: null, total: { $sum: '$totalPrice' } } },
        ]);

        const ordersByStatus = await Order.aggregate([
            { $group: { _id: '$orderStatus', count: { $sum: 1 } } },
        ]);

        const recentOrders = await Order.find()
            .populate('user', 'name email')
            .sort('-createdAt')
            .limit(10);

        // Monthly sales (last 6 months)
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

        const monthlySales = await Order.aggregate([
            { $match: { createdAt: { $gte: sixMonthsAgo } } },
            {
                $group: {
                    _id: {
                        month: { $month: '$createdAt' },
                        year: { $year: '$createdAt' },
                    },
                    revenue: { $sum: '$totalPrice' },
                    orders: { $sum: 1 },
                },
            },
            { $sort: { '_id.year': 1, '_id.month': 1 } },
        ]);

        const topProducts = await Product.find()
            .sort('-ratings -numReviews')
            .limit(5)
            .select('name price ratings numReviews images');

        res.status(200).json({
            success: true,
            stats: {
                totalUsers,
                totalProducts,
                totalOrders,
                totalRevenue: revenue[0]?.total || 0,
                ordersByStatus,
                monthlySales,
                topProducts,
                recentOrders,
            },
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get seller dashboard stats
// @route   GET /api/v1/admin/seller-stats
exports.getSellerStats = async (req, res, next) => {
    try {
        const totalProducts = await Product.countDocuments({ seller: req.user.id });

        const orders = await Order.find({
            'orderItems.product': {
                $in: await Product.find({ seller: req.user.id }).distinct('_id'),
            },
        });

        const totalOrders = orders.length;
        const totalEarnings = orders.reduce((sum, order) => sum + order.totalPrice, 0);

        res.status(200).json({
            success: true,
            stats: {
                totalProducts,
                totalOrders,
                totalEarnings,
            },
        });
    } catch (error) {
        next(error);
    }
};
