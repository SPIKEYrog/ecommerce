const User = require('../models/User');
const AppError = require('../utils/AppError');
const sendToken = require('../utils/sendToken');
const crypto = require('crypto');

// @desc    Register user
// @route   POST /api/v1/auth/register
exports.register = async (req, res, next) => {
    try {
        const { name, email, password, role } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return next(new AppError('Email already registered', 400));
        }

        const user = await User.create({
            name,
            email,
            password,
            role: role === 'seller' ? 'seller' : 'user',
        });

        // Generate verification token
        const verificationToken = user.getVerificationToken();
        await user.save({ validateBeforeSave: false });

        // For demo purposes, we'll auto-verify or log the token
        // In production, sendEmail(user.email, verificationToken) would go here
        console.log(`Verification Token for ${user.email}: ${verificationToken}`);

        sendToken(user, 201, res);
    } catch (error) {
        next(error);
    }
};

// @desc    Verify Email
// @route   GET /api/v1/auth/verify/:token
exports.verifyEmail = async (req, res, next) => {
    try {
        const verificationToken = crypto
            .createHash('sha256')
            .update(req.params.token)
            .digest('hex');

        const user = await User.findOne({
            verificationToken,
            verificationTokenExpire: { $gt: Date.now() },
        });

        if (!user) {
            return next(new AppError('Invalid or expired verification token', 400));
        }

        user.isVerified = true;
        user.verificationToken = undefined;
        user.verificationTokenExpire = undefined;

        await user.save();

        res.status(200).json({
            success: true,
            message: 'Email verified successfully',
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Login user
// @route   POST /api/v1/auth/login
exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return next(new AppError('Please enter email and password', 400));
        }

        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            return next(new AppError('Invalid email or password', 401));
        }

        const isPasswordMatched = await user.comparePassword(password);
        if (!isPasswordMatched) {
            return next(new AppError('Invalid email or password', 401));
        }

        sendToken(user, 200, res);
    } catch (error) {
        next(error);
    }
};

// @desc    Logout user
// @route   GET /api/v1/auth/logout
exports.logout = async (req, res, next) => {
    res.cookie('token', null, {
        expires: new Date(Date.now()),
        httpOnly: true,
    });

    res.status(200).json({
        success: true,
        message: 'Logged out successfully',
    });
};

// @desc    Get current user
// @route   GET /api/v1/auth/me
exports.getMe = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);
        res.status(200).json({ success: true, user });
    } catch (error) {
        next(error);
    }
};

// @desc    Update password
// @route   PUT /api/v1/auth/password
exports.updatePassword = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id).select('+password');

        const isMatched = await user.comparePassword(req.body.oldPassword);
        if (!isMatched) {
            return next(new AppError('Old password is incorrect', 400));
        }

        user.password = req.body.newPassword;
        await user.save();

        sendToken(user, 200, res);
    } catch (error) {
        next(error);
    }
};
