const express = require('express');
const router = express.Router();
const {
    updateProfile,
    addAddress,
    deleteAddress,
    getAllUsers,
    getUserById,
    updateUserRole,
    deleteUser,
} = require('../controllers/userController');
const { protect, authorize } = require('../middlewares/auth');

// User routes
router.put('/profile', protect, updateProfile);
router.post('/address', protect, addAddress);
router.delete('/address/:addressId', protect, deleteAddress);

// Admin routes
router.get('/', protect, authorize('admin'), getAllUsers);
router.get('/:id', protect, authorize('admin'), getUserById);
router.put('/:id/role', protect, authorize('admin'), updateUserRole);
router.delete('/:id', protect, authorize('admin'), deleteUser);

module.exports = router;
