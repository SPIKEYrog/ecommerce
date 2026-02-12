const Wishlist = require('../models/Wishlist');
const AppError = require('../utils/AppError');

// @desc    Get user's wishlist
// @route   GET /api/v1/wishlist
exports.getWishlist = async (req, res, next) => {
    try {
        let wishlist = await Wishlist.findOne({ user: req.user.id }).populate(
            'products',
            'name images price discountPrice ratings numReviews'
        );

        if (!wishlist) {
            wishlist = await Wishlist.create({ user: req.user.id, products: [] });
        }

        res.status(200).json({ success: true, wishlist });
    } catch (error) {
        next(error);
    }
};

// @desc    Toggle product in wishlist
// @route   POST /api/v1/wishlist
exports.toggleWishlist = async (req, res, next) => {
    try {
        const { productId } = req.body;

        let wishlist = await Wishlist.findOne({ user: req.user.id });
        if (!wishlist) {
            wishlist = new Wishlist({ user: req.user.id, products: [] });
        }

        const index = wishlist.products.indexOf(productId);
        let action;

        if (index > -1) {
            wishlist.products.splice(index, 1);
            action = 'removed';
        } else {
            wishlist.products.push(productId);
            action = 'added';
        }

        await wishlist.save();

        wishlist = await Wishlist.findById(wishlist._id).populate(
            'products',
            'name images price discountPrice ratings numReviews'
        );

        res.status(200).json({ success: true, action, wishlist });
    } catch (error) {
        next(error);
    }
};

// @desc    Remove from wishlist
// @route   DELETE /api/v1/wishlist/:productId
exports.removeFromWishlist = async (req, res, next) => {
    try {
        const wishlist = await Wishlist.findOne({ user: req.user.id });
        if (!wishlist) {
            return next(new AppError('Wishlist not found', 404));
        }

        wishlist.products = wishlist.products.filter(
            (id) => id.toString() !== req.params.productId
        );

        await wishlist.save();

        const updated = await Wishlist.findById(wishlist._id).populate(
            'products',
            'name images price discountPrice ratings numReviews'
        );

        res.status(200).json({ success: true, wishlist: updated });
    } catch (error) {
        next(error);
    }
};
