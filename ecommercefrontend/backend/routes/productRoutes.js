const express = require('express');
const router = express.Router();
const {
    getAllProducts, getProduct, createProduct, updateProduct, deleteProduct,
    getFeaturedProducts, getTopRatedProducts, getDealProducts,
    getSellerProducts, searchAutocomplete,
} = require('../controllers/productController');
const { protect, authorize } = require('../middlewares/auth');
const upload = require('../middlewares/upload');

// Public routes
router.get('/featured', getFeaturedProducts);
router.get('/top-rated', getTopRatedProducts);
router.get('/deals', getDealProducts);
router.get('/search/autocomplete', searchAutocomplete);
router.get('/', getAllProducts);
router.get('/:id', getProduct);

// Protected routes (seller/admin)
router.get('/seller/me', protect, authorize('seller', 'admin'), getSellerProducts);
router.post('/', protect, authorize('seller', 'admin'), upload.array('images', 5), createProduct);
router.put('/:id', protect, authorize('seller', 'admin'), upload.array('images', 5), updateProduct);
router.delete('/:id', protect, authorize('seller', 'admin'), deleteProduct);

module.exports = router;
