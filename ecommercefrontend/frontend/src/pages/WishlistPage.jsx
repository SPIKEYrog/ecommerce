import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FiHeart, FiShoppingBag } from 'react-icons/fi';
import { fetchWishlist } from '../features/wishlistSlice';
import ProductCard from '../components/product/ProductCard';

const WishlistPage = () => {
    const dispatch = useDispatch();
    const { wishlist } = useSelector((s) => s.wishlist);
    const { isAuthenticated } = useSelector((s) => s.auth);

    useEffect(() => { if (isAuthenticated) dispatch(fetchWishlist()); }, [dispatch, isAuthenticated]);

    if (!isAuthenticated) {
        return (
            <div className="container py-20 text-center">
                <p className="text-6xl mb-4">❤️</p>
                <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Please login to view your wishlist</h2>
                <Link to="/login" className="inline-flex items-center gap-2 mt-4 px-6 py-3 rounded-xl text-sm font-bold text-white" style={{ background: '#6366f1', textDecoration: 'none' }}>Login</Link>
            </div>
        );
    }

    return (
        <div className="container py-8">
            <h1 className="text-2xl font-bold mb-6 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                <FiHeart style={{ color: '#ef4444' }} /> My Wishlist ({wishlist?.products?.length || 0} items)
            </h1>

            {!wishlist?.products?.length ? (
                <div className="text-center py-20">
                    <p className="text-6xl mb-4">💔</p>
                    <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Your wishlist is empty</h3>
                    <Link to="/products" className="inline-flex items-center gap-2 mt-4 px-6 py-3 rounded-xl text-sm font-bold text-white" style={{ background: '#6366f1', textDecoration: 'none' }}>
                        <FiShoppingBag /> Browse Products
                    </Link>
                </div>
            ) : (
                <div className="product-grid">
                    {wishlist.products.map((product) => (
                        <motion.div key={product._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <ProductCard product={product} />
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default WishlistPage;
