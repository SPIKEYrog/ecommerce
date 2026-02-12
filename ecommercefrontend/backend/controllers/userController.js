const User = require('../models/User');
const AppError = require('../utils/AppError');

// @desc    Update user profile
// @route   PUT /api/v1/users/profile
exports.updateProfile = async (req, res, next) => {
    try {
        const updates = {
            name: req.body.name,
            email: req.body.email,
            phone: req.body.phone,
        };

        // Remove undefined fields
        Object.keys(updates).forEach((key) => updates[key] === undefined && delete updates[key]);

        const user = await User.findByIdAndUpdate(req.user.id, updates, {
            new: true,
            runValidators: true,
        });

        res.status(200).json({ success: true, user });
    } catch (error) {
        next(error);
    }
};

// @desc    Add/Update address
// @route   POST /api/v1/users/address
exports.addAddress = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);

        if (req.body.isDefault) {
            user.addresses.forEach((addr) => (addr.isDefault = false));
        }

        user.addresses.push(req.body);
        await user.save();

        res.status(200).json({ success: true, addresses: user.addresses });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete address
// @route   DELETE /api/v1/users/address/:addressId
exports.deleteAddress = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);
        user.addresses = user.addresses.filter(
            (addr) => addr._id.toString() !== req.params.addressId
        );
        await user.save();

        res.status(200).json({ success: true, addresses: user.addresses });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all users (Admin)
// @route   GET /api/v1/users
exports.getAllUsers = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 20;
        const skip = (page - 1) * limit;

        const users = await User.find().skip(skip).limit(limit).sort('-createdAt');
        const total = await User.countDocuments();

        res.status(200).json({
            success: true,
            count: users.length,
            total,
            totalPages: Math.ceil(total / limit),
            page,
            users,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get user by ID (Admin)
// @route   GET /api/v1/users/:id
exports.getUserById = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return next(new AppError('User not found', 404));
        }
        res.status(200).json({ success: true, user });
    } catch (error) {
        next(error);
    }
};

// @desc    Update user role (Admin)
// @route   PUT /api/v1/users/:id/role
exports.updateUserRole = async (req, res, next) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            { role: req.body.role },
            { new: true, runValidators: true }
        );

        if (!user) {
            return next(new AppError('User not found', 404));
        }

        res.status(200).json({ success: true, user });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete user (Admin)
// @route   DELETE /api/v1/users/:id
exports.deleteUser = async (req, res, next) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return next(new AppError('User not found', 404));
        }
        res.status(200).json({ success: true, message: 'User deleted' });
    } catch (error) {
        next(error);
    }
};
