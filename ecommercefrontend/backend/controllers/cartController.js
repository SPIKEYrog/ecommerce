const Cart = require('../models/Cart');
const Product = require('../models/Product');
const AppError = require('../utils/AppError');

// @desc    Get user's cart
// @route   GET /api/v1/cart
exports.getCart = async (req, res, next) => {
    try {
        let cart = await Cart.findOne({ user: req.user.id }).populate(
            'items.product',
            'name images price discountPrice stock'
        );

        if (!cart) {
            cart = await Cart.create({ user: req.user.id, items: [] });
        }

        res.status(200).json({ success: true, cart });
    } catch (error) {
        next(error);
    }
};

// @desc    Add item to cart
// @route   POST /api/v1/cart
exports.addToCart = async (req, res, next) => {
    try {
        const { productId, quantity = 1 } = req.body;

        const product = await Product.findById(productId);
        if (!product) {
            return next(new AppError('Product not found', 404));
        }

        if (product.stock < quantity) {
            return next(new AppError('Product out of stock', 400));
        }

        let cart = await Cart.findOne({ user: req.user.id });
        if (!cart) {
            cart = new Cart({ user: req.user.id, items: [] });
        }

        const existingItem = cart.items.find(
            (item) => item.product.toString() === productId
        );

        if (existingItem) {
            existingItem.quantity += quantity;
            existingItem.price = product.discountPrice || product.price;
        } else {
            cart.items.push({
                product: productId,
                quantity,
                price: product.discountPrice || product.price,
            });
        }

        await cart.save();

        cart = await Cart.findById(cart._id).populate(
            'items.product',
            'name images price discountPrice stock'
        );

        res.status(200).json({ success: true, cart });
    } catch (error) {
        next(error);
    }
};

// @desc    Update cart item quantity
// @route   PUT /api/v1/cart/:productId
exports.updateCartItem = async (req, res, next) => {
    try {
        const { quantity } = req.body;
        const cart = await Cart.findOne({ user: req.user.id });

        if (!cart) {
            return next(new AppError('Cart not found', 404));
        }

        const item = cart.items.find(
            (item) => item.product.toString() === req.params.productId
        );

        if (!item) {
            return next(new AppError('Item not found in cart', 404));
        }

        if (quantity <= 0) {
            cart.items = cart.items.filter(
                (item) => item.product.toString() !== req.params.productId
            );
        } else {
            item.quantity = quantity;
        }

        await cart.save();

        const updatedCart = await Cart.findById(cart._id).populate(
            'items.product',
            'name images price discountPrice stock'
        );

        res.status(200).json({ success: true, cart: updatedCart });
    } catch (error) {
        next(error);
    }
};

// @desc    Remove item from cart
// @route   DELETE /api/v1/cart/:productId
exports.removeFromCart = async (req, res, next) => {
    try {
        const cart = await Cart.findOne({ user: req.user.id });
        if (!cart) {
            return next(new AppError('Cart not found', 404));
        }

        cart.items = cart.items.filter(
            (item) => item.product.toString() !== req.params.productId
        );

        await cart.save();

        const updatedCart = await Cart.findById(cart._id).populate(
            'items.product',
            'name images price discountPrice stock'
        );

        res.status(200).json({ success: true, cart: updatedCart });
    } catch (error) {
        next(error);
    }
};

// @desc    Clear cart
// @route   DELETE /api/v1/cart
exports.clearCart = async (req, res, next) => {
    try {
        const cart = await Cart.findOne({ user: req.user.id });
        if (cart) {
            cart.items = [];
            await cart.save();
        }
        res.status(200).json({ success: true, message: 'Cart cleared' });
    } catch (error) {
        next(error);
    }
};
