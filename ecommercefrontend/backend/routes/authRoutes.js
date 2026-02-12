const express = require('express');
const router = express.Router();
const { register, login, logout, getMe, updatePassword, verifyEmail } = require('../controllers/authController');
const { protect } = require('../middlewares/auth');
const { authLimiter } = require('../middlewares/rateLimiter');

router.post('/register', authLimiter, register);
router.get('/verify/:token', verifyEmail);
router.post('/login', authLimiter, login);
router.get('/logout', logout);
router.get('/me', protect, getMe);
router.put('/password', protect, updatePassword);

module.exports = router;
