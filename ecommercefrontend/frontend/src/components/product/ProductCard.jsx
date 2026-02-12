import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi';
import { addToCart } from '../../features/cartSlice';
import { toggleWishlistItem } from '../../features/wishlistSlice';
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
    const dispatch = useDispatch();
    const { isAuthenticated } = useSelector((s) => s.auth);
    const { wishlist } = useSelector((s) => s.wishlist);
    const { darkMode } = useSelector((s) => s.ui);

    const isWishlisted = wishlist?.products?.some(
        (p) => (p._id || p) === product._id
    );

    const discount = product.discountPrice
        ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
        : 0;

    const handleAddToCart = async (e) => {
        e.preventDefault();
        if (!isAuthenticated) return toast.error('Please login to add to cart');
        try {
            await dispatch(addToCart({ productId: product._id })).unwrap();
            toast.success('Added to cart!');
        } catch (err) {
            toast.error(err || 'Failed to add to cart');
        }
    };

    const handleWishlist = (e) => {
        e.preventDefault();
        if (!isAuthenticated) return toast.error('Please login to add to wishlist');
        dispatch(toggleWishlistItem(product._id));
        toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
    };

    return (
        <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
            <Link to={`/products/${product._id}`}
                className="block group rounded-2xl overflow-hidden"
                style={{
                    background: 'var(--bg-card)',
                    border: '1.5px solid var(--border-color)',
                    textDecoration: 'none',
                    boxShadow: 'var(--shadow-sm)',
                    transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = 'var(--shadow-lg), var(--shadow-glow)';
                    e.currentTarget.style.borderColor = darkMode ? 'rgba(255,255,255,0.15)' : 'rgba(99,102,241,0.2)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                    e.currentTarget.style.borderColor = 'var(--border-color)';
                }}>

                {/* Image */}
                <div className="relative overflow-hidden" style={{ aspectRatio: '1', background: 'var(--bg-secondary)' }}>
                    <img src={product.images?.[0]?.url || 'https://placehold.co/300x300/e2e8f0/64748b?text=No+Image'} alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />

                    {/* Discount Badge */}
                    {discount > 0 && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-xs font-bold"
                            style={{ background: darkMode ? '#ffffff' : 'var(--gradient-warm)', color: darkMode ? '#000000' : '#ffffff' }}>
                            {discount}% OFF
                        </span>
                    )}

                    {/* Action Buttons */}
                    <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <button onClick={handleWishlist}
                            className="w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-all shadow-md"
                            style={{
                                background: isWishlisted ? (darkMode ? '#fff' : 'var(--gradient-warm)') : 'rgba(255,255,255,0.95)',
                                color: isWishlisted ? (darkMode ? '#000' : '#fff') : (darkMode ? '#000' : '#6366f1'),
                            }}>
                            <FiHeart size={17} fill={isWishlisted ? 'currentColor' : 'none'} />
                        </button>
                    </div>

                    {/* Add to Cart */}
                    <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                        <button onClick={handleAddToCart}
                            className="w-full py-3 text-sm font-bold flex items-center justify-center gap-2"
                            style={{ background: darkMode ? '#ffffff' : 'var(--gradient-primary)', color: darkMode ? '#000000' : '#ffffff' }}>
                            <FiShoppingCart size={15} /> Add to Cart
                        </button>
                    </div>
                </div>

                {/* Details */}
                <div className="p-4">
                    <p className="text-xs font-semibold mb-1 uppercase tracking-wider" style={{ color: 'var(--color-primary)' }}>
                        {product.brand}
                    </p>
                    <h3 className="text-sm font-semibold mb-2"
                        style={{
                            color: 'var(--text-primary)',
                            lineHeight: '1.5',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                            minHeight: '2.5em',
                        }}>
                        {product.name}
                    </h3>

                    {/* Rating */}
                    <div className="flex items-center gap-1.5 mb-3">
                        <span className="flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold"
                            style={{ background: darkMode ? '#ffffff' : (product.ratings >= 4 ? '#10b981' : product.ratings >= 3 ? '#f59e0b' : '#ef4444'), color: darkMode ? '#000000' : '#ffffff' }}>
                            {product.ratings} <FiStar size={11} fill="currentColor" />
                        </span>
                        <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>({product.numReviews})</span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                            ₹{(product.discountPrice || product.price).toLocaleString()}
                        </span>
                        {product.discountPrice > 0 && (
                            <>
                                <span className="text-sm line-through" style={{ color: 'var(--text-muted)' }}>
                                    ₹{product.price.toLocaleString()}
                                </span>
                                <span className="text-xs font-bold px-1.5 py-0.5 rounded" style={{ color: darkMode ? '#ffffff' : '#10b981', background: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(16,185,129,0.1)' }}>
                                    {discount}% off
                                </span>
                            </>
                        )}
                    </div>
                </div>
            </Link>
        </motion.div>
    );
};

export default ProductCard;
