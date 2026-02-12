const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const AppError = require('../utils/AppError');

// @desc    Create order
// @route   POST /api/v1/orders
exports.createOrder = async (req, res, next) => {
    try {
        const { shippingAddress, paymentMethod = 'cod' } = req.body;

        const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');

        if (!cart || cart.items.length === 0) {
            return next(new AppError('Cart is empty', 400));
        }

        // Build order items
        const orderItems = cart.items.map((item) => ({
            product: item.product._id,
            name: item.product.name,
            quantity: item.quantity,
            price: item.price,
            image: item.product.images[0]?.url || '',
        }));

        // Calculate prices
        const itemsPrice = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const taxPrice = Math.round(itemsPrice * 0.18); // 18% GST
        const shippingPrice = itemsPrice > 500 ? 0 : 40;
        const totalPrice = itemsPrice + taxPrice + shippingPrice;

        const order = await Order.create({
            user: req.user.id,
            orderItems,
            shippingAddress,
            paymentInfo: {
                method: paymentMethod,
                status: paymentMethod === 'cod' ? 'pending' : 'pending',
            },
            itemsPrice,
            taxPrice,
            shippingPrice,
            totalPrice,
        });

        // Update stock
        for (const item of cart.items) {
            await Product.findByIdAndUpdate(item.product._id, {
                $inc: { stock: -item.quantity },
            });
        }

        // Clear cart
        cart.items = [];
        await cart.save();

        res.status(201).json({ success: true, order });
    } catch (error) {
        next(error);
    }
};

// @desc    Get user's orders
// @route   GET /api/v1/orders/me
exports.getMyOrders = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 10;
        const skip = (page - 1) * limit;

        const orders = await Order.find({ user: req.user.id })
            .sort('-createdAt')
            .skip(skip)
            .limit(limit);

        const total = await Order.countDocuments({ user: req.user.id });

        res.status(200).json({
            success: true,
            count: orders.length,
            total,
            totalPages: Math.ceil(total / limit),
            page,
            orders,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single order
// @route   GET /api/v1/orders/:id
exports.getOrder = async (req, res, next) => {
    try {
        const order = await Order.findById(req.params.id).populate('user', 'name email');

        if (!order) {
            return next(new AppError('Order not found', 404));
        }

        // Users can only see their own orders (admins can see all)
        if (req.user.role !== 'admin' && order.user._id.toString() !== req.user.id) {
            return next(new AppError('Not authorized to view this order', 403));
        }

        res.status(200).json({ success: true, order });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all orders (Admin)
// @route   GET /api/v1/orders
exports.getAllOrders = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 20;
        const skip = (page - 1) * limit;

        const orders = await Order.find()
            .populate('user', 'name email')
            .sort('-createdAt')
            .skip(skip)
            .limit(limit);

        const total = await Order.countDocuments();
        const totalAmount = await Order.aggregate([
            { $group: { _id: null, total: { $sum: '$totalPrice' } } },
        ]);

        res.status(200).json({
            success: true,
            count: orders.length,
            total,
            totalPages: Math.ceil(total / limit),
            page,
            totalAmount: totalAmount[0]?.total || 0,
            orders,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update order status (Admin)
// @route   PUT /api/v1/orders/:id
exports.updateOrderStatus = async (req, res, next) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return next(new AppError('Order not found', 404));
        }

        if (order.orderStatus === 'delivered') {
            return next(new AppError('Order has already been delivered', 400));
        }

        order.orderStatus = req.body.status;

        if (req.body.status === 'delivered') {
            order.deliveredAt = Date.now();
            order.paymentInfo.status = 'paid';
            order.paymentInfo.paidAt = Date.now();
        }

        if (req.body.status === 'cancelled') {
            order.cancelledAt = Date.now();
            // Restore stock
            for (const item of order.orderItems) {
                await Product.findByIdAndUpdate(item.product, {
                    $inc: { stock: item.quantity },
                });
            }
        }

        if (req.body.trackingNumber) {
            order.trackingNumber = req.body.trackingNumber;
        }

        await order.save();

        res.status(200).json({ success: true, order });
    } catch (error) {
        next(error);
    }
};

// @desc    Cancel order (User)
// @route   PUT /api/v1/orders/:id/cancel
exports.cancelOrder = async (req, res, next) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return next(new AppError('Order not found', 404));
        }

        if (order.user.toString() !== req.user.id) {
            return next(new AppError('Not authorized', 403));
        }

        if (['delivered', 'cancelled'].includes(order.orderStatus)) {
            return next(new AppError(`Order cannot be cancelled (status: ${order.orderStatus})`, 400));
        }

        order.orderStatus = 'cancelled';
        order.cancelledAt = Date.now();

        // Restore stock
        for (const item of order.orderItems) {
            await Product.findByIdAndUpdate(item.product, {
                $inc: { stock: item.quantity },
            });
        }

        await order.save();

        res.status(200).json({ success: true, order });
    } catch (error) {
        next(error);
    }
};
