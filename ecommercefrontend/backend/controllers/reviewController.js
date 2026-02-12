const Review = require('../models/Review');
const Product = require('../models/Product');
const AppError = require('../utils/AppError');

// @desc    Get reviews for a product
// @route   GET /api/v1/reviews/product/:productId
exports.getProductReviews = async (req, res, next) => {
    try {
        const reviews = await Review.find({ product: req.params.productId })
            .populate('user', 'name avatar')
            .sort('-createdAt');

        res.status(200).json({ success: true, count: reviews.length, reviews });
    } catch (error) {
        next(error);
    }
};

// @desc    Create/Update review
// @route   POST /api/v1/reviews
exports.createReview = async (req, res, next) => {
    try {
        const { productId, rating, comment, title } = req.body;

        const product = await Product.findById(productId);
        if (!product) {
            return next(new AppError('Product not found', 404));
        }

        const existingReview = await Review.findOne({
            user: req.user.id,
            product: productId,
        });

        if (existingReview) {
            existingReview.rating = rating;
            existingReview.comment = comment;
            existingReview.title = title;
            await existingReview.save();
            return res.status(200).json({ success: true, review: existingReview });
        }

        const review = await Review.create({
            user: req.user.id,
            product: productId,
            rating,
            comment,
            title,
        });

        res.status(201).json({ success: true, review });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete review
// @route   DELETE /api/v1/reviews/:id
exports.deleteReview = async (req, res, next) => {
    try {
        const review = await Review.findById(req.params.id);

        if (!review) {
            return next(new AppError('Review not found', 404));
        }

        if (req.user.role !== 'admin' && review.user.toString() !== req.user.id) {
            return next(new AppError('Not authorized to delete this review', 403));
        }

        await Review.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true, message: 'Review deleted' });
    } catch (error) {
        next(error);
    }
};
