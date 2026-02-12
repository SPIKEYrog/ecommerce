const Category = require('../models/Category');
const AppError = require('../utils/AppError');

// @desc    Get all categories
// @route   GET /api/v1/categories
exports.getAllCategories = async (req, res, next) => {
    try {
        const categories = await Category.find({ isActive: true }).populate('parent', 'name slug');
        res.status(200).json({ success: true, count: categories.length, categories });
    } catch (error) {
        next(error);
    }
};

// @desc    Get category by slug
// @route   GET /api/v1/categories/:slug
exports.getCategoryBySlug = async (req, res, next) => {
    try {
        const category = await Category.findOne({ slug: req.params.slug });
        if (!category) {
            return next(new AppError('Category not found', 404));
        }
        const subcategories = await Category.find({ parent: category._id, isActive: true });
        res.status(200).json({ success: true, category, subcategories });
    } catch (error) {
        next(error);
    }
};

// @desc    Create category (Admin)
// @route   POST /api/v1/categories
exports.createCategory = async (req, res, next) => {
    try {
        const category = await Category.create(req.body);
        res.status(201).json({ success: true, category });
    } catch (error) {
        next(error);
    }
};

// @desc    Update category (Admin)
// @route   PUT /api/v1/categories/:id
exports.updateCategory = async (req, res, next) => {
    try {
        const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!category) {
            return next(new AppError('Category not found', 404));
        }
        res.status(200).json({ success: true, category });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete category (Admin)
// @route   DELETE /api/v1/categories/:id
exports.deleteCategory = async (req, res, next) => {
    try {
        const category = await Category.findByIdAndDelete(req.params.id);
        if (!category) {
            return next(new AppError('Category not found', 404));
        }
        res.status(200).json({ success: true, message: 'Category deleted' });
    } catch (error) {
        next(error);
    }
};
