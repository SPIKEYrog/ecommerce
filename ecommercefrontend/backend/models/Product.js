const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Please enter product name'],
            trim: true,
            maxLength: [200, 'Product name cannot exceed 200 characters'],
        },
        description: {
            type: String,
            required: [true, 'Please enter product description'],
            maxLength: [4000, 'Description cannot exceed 4000 characters'],
        },
        highlights: [String],
        price: {
            type: Number,
            required: [true, 'Please enter product price'],
            min: [0, 'Price cannot be negative'],
        },
        discountPrice: {
            type: Number,
            default: 0,
            validate: {
                validator: function (val) {
                    return val < this.price;
                },
                message: 'Discount price must be less than regular price',
            },
        },
        images: [
            {
                public_id: { type: String, required: true },
                url: { type: String, required: true },
            },
        ],
        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Category',
            required: [true, 'Please select a category'],
        },
        seller: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        stock: {
            type: Number,
            required: [true, 'Please enter product stock'],
            min: [0, 'Stock cannot be negative'],
            default: 1,
        },
        brand: {
            type: String,
            trim: true,
        },
        ratings: {
            type: Number,
            default: 0,
            min: 0,
            max: 5,
        },
        numReviews: {
            type: Number,
            default: 0,
        },
        isFeatured: {
            type: Boolean,
            default: false,
        },
        tags: [String],
        specifications: [
            {
                key: String,
                value: String,
            },
        ],
    },
    { timestamps: true }
);

// Indexes for search and filtering
productSchema.index({ name: 'text', description: 'text', brand: 'text' });
productSchema.index({ category: 1 });
productSchema.index({ price: 1 });
productSchema.index({ ratings: -1 });
productSchema.index({ seller: 1 });
productSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Product', productSchema);
