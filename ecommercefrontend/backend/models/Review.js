const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product',
            required: true,
        },
        title: {
            type: String,
            trim: true,
            maxLength: 100,
        },
        rating: {
            type: Number,
            required: [true, 'Please add a rating'],
            min: 1,
            max: 5,
        },
        comment: {
            type: String,
            required: [true, 'Please add a review comment'],
            maxLength: 1000,
        },
    },
    { timestamps: true }
);

// One review per user per product
reviewSchema.index({ user: 1, product: 1 }, { unique: true });
reviewSchema.index({ product: 1 });

// Static method to calculate average rating
reviewSchema.statics.calcAverageRating = async function (productId) {
    const result = await this.aggregate([
        { $match: { product: productId } },
        {
            $group: {
                _id: '$product',
                avgRating: { $avg: '$rating' },
                numReviews: { $sum: 1 },
            },
        },
    ]);

    const Product = require('./Product');
    if (result.length > 0) {
        await Product.findByIdAndUpdate(productId, {
            ratings: Math.round(result[0].avgRating * 10) / 10,
            numReviews: result[0].numReviews,
        });
    } else {
        await Product.findByIdAndUpdate(productId, { ratings: 0, numReviews: 0 });
    }
};

reviewSchema.post('save', function () {
    this.constructor.calcAverageRating(this.product);
});

reviewSchema.post('findOneAndDelete', function (doc) {
    if (doc) doc.constructor.calcAverageRating(doc.product);
});

module.exports = mongoose.model('Review', reviewSchema);
