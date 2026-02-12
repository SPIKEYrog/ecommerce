const Product = require('../models/Product');
const AppError = require('../utils/AppError');
const ApiFeatures = require('../utils/apiFeatures');
const cloudinary = require('../config/cloudinary');

// Helper: upload buffer to Cloudinary
const uploadToCloudinary = (buffer, folder = 'ecommerce/products') => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            { folder, resource_type: 'image', transformation: [{ width: 800, height: 800, crop: 'limit', quality: 'auto' }] },
            (error, result) => {
                if (error) reject(error);
                else resolve({ public_id: result.public_id, url: result.secure_url });
            }
        );
        stream.end(buffer);
    });
};

// @desc    Get all products
// @route   GET /api/v1/products
exports.getAllProducts = async (req, res, next) => {
    try {
        const resultPerPage = parseInt(req.query.limit, 10) || 12;
        const countQuery = new ApiFeatures(Product.find(), req.query).search().filter();
        const filteredCount = await Product.countDocuments(countQuery.query.getFilter());
        const apiFeatures = new ApiFeatures(Product.find(), req.query).search().filter().sort().paginate(resultPerPage);
        const products = await apiFeatures.query.populate('category', 'name slug');

        res.status(200).json({
            success: true, count: products.length, filteredCount,
            totalPages: Math.ceil(filteredCount / resultPerPage),
            page: apiFeatures.page, products,
        });
    } catch (error) { next(error); }
};

// @desc    Get single product
// @route   GET /api/v1/products/:id
exports.getProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id)
            .populate('category', 'name slug')
            .populate('seller', 'name');
        if (!product) return next(new AppError('Product not found', 404));
        res.status(200).json({ success: true, product });
    } catch (error) { next(error); }
};

// @desc    Create product with Cloudinary image upload
// @route   POST /api/v1/products
exports.createProduct = async (req, res, next) => {
    try {
        req.body.seller = req.user.id;

        // Handle file uploads via multer
        if (req.files && req.files.length > 0) {
            const uploadPromises = req.files.map((file) => uploadToCloudinary(file.buffer));
            req.body.images = await Promise.all(uploadPromises);
        } else if (!req.body.images || req.body.images.length === 0) {
            req.body.images = [{ public_id: 'placeholder', url: 'https://via.placeholder.com/500x500?text=Product+Image' }];
        }

        // Parse highlights and tags if sent as strings
        if (typeof req.body.highlights === 'string') req.body.highlights = JSON.parse(req.body.highlights);
        if (typeof req.body.tags === 'string') req.body.tags = JSON.parse(req.body.tags);

        const product = await Product.create(req.body);
        res.status(201).json({ success: true, product });
    } catch (error) { next(error); }
};

// @desc    Update product
// @route   PUT /api/v1/products/:id
exports.updateProduct = async (req, res, next) => {
    try {
        let product = await Product.findById(req.params.id);
        if (!product) return next(new AppError('Product not found', 404));
        if (req.user.role !== 'admin' && product.seller.toString() !== req.user.id) {
            return next(new AppError('You can only update your own products', 403));
        }

        // Handle new file uploads
        if (req.files && req.files.length > 0) {
            // Delete old images from Cloudinary
            for (const img of product.images) {
                if (img.public_id && img.public_id !== 'placeholder') {
                    try { await cloudinary.uploader.destroy(img.public_id); } catch (e) { /* ignore */ }
                }
            }
            const uploadPromises = req.files.map((file) => uploadToCloudinary(file.buffer));
            req.body.images = await Promise.all(uploadPromises);
        }

        if (typeof req.body.highlights === 'string') req.body.highlights = JSON.parse(req.body.highlights);
        if (typeof req.body.tags === 'string') req.body.tags = JSON.parse(req.body.tags);

        product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        res.status(200).json({ success: true, product });
    } catch (error) { next(error); }
};

// @desc    Delete product (remove Cloudinary images too)
// @route   DELETE /api/v1/products/:id
exports.deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return next(new AppError('Product not found', 404));
        if (req.user.role !== 'admin' && product.seller.toString() !== req.user.id) {
            return next(new AppError('You can only delete your own products', 403));
        }

        // Delete images from Cloudinary
        for (const img of product.images) {
            if (img.public_id && img.public_id !== 'placeholder' && !img.public_id.startsWith('p')) {
                try { await cloudinary.uploader.destroy(img.public_id); } catch (e) { /* ignore */ }
            }
        }

        await Product.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true, message: 'Product deleted' });
    } catch (error) { next(error); }
};

// @desc    Get featured products
exports.getFeaturedProducts = async (req, res, next) => {
    try {
        const products = await Product.find({ isFeatured: true }).limit(10).populate('category', 'name slug');
        res.status(200).json({ success: true, products });
    } catch (error) { next(error); }
};

// @desc    Get top rated products
exports.getTopRatedProducts = async (req, res, next) => {
    try {
        const products = await Product.find().sort('-ratings').limit(10).populate('category', 'name slug');
        res.status(200).json({ success: true, products });
    } catch (error) { next(error); }
};

// @desc    Get deal of the day
exports.getDealProducts = async (req, res, next) => {
    try {
        const products = await Product.find({ discountPrice: { $gt: 0 } }).sort('-discountPrice').limit(8).populate('category', 'name slug');
        res.status(200).json({ success: true, products });
    } catch (error) { next(error); }
};

// @desc    Get seller's products
exports.getSellerProducts = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 12;
        const skip = (page - 1) * limit;
        const products = await Product.find({ seller: req.user.id }).skip(skip).limit(limit).sort('-createdAt').populate('category', 'name slug');
        const total = await Product.countDocuments({ seller: req.user.id });
        res.status(200).json({ success: true, count: products.length, total, totalPages: Math.ceil(total / limit), page, products });
    } catch (error) { next(error); }
};

// @desc    Search autocomplete
exports.searchAutocomplete = async (req, res, next) => {
    try {
        const { q } = req.query;
        if (!q) return res.status(200).json({ success: true, suggestions: [] });
        const products = await Product.find({ name: { $regex: q, $options: 'i' } }, { name: 1, _id: 1 }).limit(8);
        res.status(200).json({ success: true, suggestions: products.map((p) => ({ id: p._id, name: p.name })) });
    } catch (error) { next(error); }
};
