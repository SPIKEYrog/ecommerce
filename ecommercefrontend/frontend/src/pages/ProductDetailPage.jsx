import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiHeart, FiStar, FiMinus, FiPlus, FiChevronRight, FiTruck, FiShield, FiRefreshCw } from 'react-icons/fi';
import { fetchProductById, clearCurrentProduct } from '../features/productSlice';
import { addToCart } from '../features/cartSlice';
import { toggleWishlistItem } from '../features/wishlistSlice';
import toast from 'react-hot-toast';
import GradientButton from '../components/ui/GradientButton';

const ProductDetailPage = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { currentProduct: product, loading } = useSelector((s) => s.products);
    const { isAuthenticated } = useSelector((s) => s.auth);
    const [selectedImage, setSelectedImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('description');

    useEffect(() => {
        dispatch(fetchProductById(id));
        return () => dispatch(clearCurrentProduct());
    }, [dispatch, id]);

    const handleAddToCart = async () => {
        if (!isAuthenticated) return toast.error('Please login to add to cart');
        try {
            await dispatch(addToCart({ productId: product._id, quantity })).unwrap();
            toast.success('Added to cart!');
        } catch (err) {
            toast.error(err || 'Failed to add to cart');
        }
    };

    const handleWishlist = () => {
        if (!isAuthenticated) return toast.error('Please login to add to wishlist');
        dispatch(toggleWishlistItem(product._id));
        toast.success('Updated wishlist!');
    };

    if (loading || !product) {
        return (
            <div className="container py-8">
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="skeleton" style={{ height: '500px', borderRadius: '16px' }}></div>
                    <div className="space-y-4">
                        <div className="skeleton" style={{ height: '20px', width: '60%' }}></div>
                        <div className="skeleton" style={{ height: '32px', width: '80%' }}></div>
                        <div className="skeleton" style={{ height: '16px', width: '40%' }}></div>
                        <div className="skeleton" style={{ height: '36px', width: '50%' }}></div>
                        <div className="skeleton" style={{ height: '100px' }}></div>
                    </div>
                </div>
            </div>
        );
    }

    const discount = product.discountPrice ? Math.round(((product.price - product.discountPrice) / product.price) * 100) : 0;

    return (
        <div className="container py-8">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm mb-6" style={{ color: 'var(--text-muted)' }}>
                <Link to="/" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Home</Link>
                <FiChevronRight size={14} />
                <Link to="/products" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Products</Link>
                <FiChevronRight size={14} />
                <span style={{ color: 'var(--text-primary)' }}>{product.name}</span>
            </div>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                {/* Image Gallery */}
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                    <div className="rounded-2xl overflow-hidden mb-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', aspectRatio: '1' }}>
                        <img src={product.images[selectedImage]?.url} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    {product.images.length > 1 && (
                        <div className="flex gap-3">
                            {product.images.map((img, i) => (
                                <button key={i} onClick={() => setSelectedImage(i)}
                                    className="w-20 h-20 rounded-xl overflow-hidden transition-all"
                                    style={{ border: `2px solid ${selectedImage === i ? '#111' : 'var(--border-color)'}`, opacity: selectedImage === i ? 1 : 0.6 }}>
                                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    )}
                </motion.div>

                {/* Product Info */}
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
                    {product.brand && <p className="text-sm font-medium" style={{ color: '#555' }}>{product.brand}</p>}
                    <h1 className="text-2xl lg:text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>{product.name}</h1>

                    {/* Rating */}
                    <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1 px-2 py-1 rounded-lg text-sm font-bold text-white" style={{ background: product.ratings >= 4 ? '#333' : '#888' }}>
                            {product.ratings} <FiStar size={12} fill="currentColor" />
                        </span>
                        <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{product.numReviews} Reviews</span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-3 flex-wrap py-3" style={{ borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
                        <span className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>₹{(product.discountPrice || product.price).toLocaleString()}</span>
                        {product.discountPrice > 0 && (
                            <>
                                <span className="text-lg line-through" style={{ color: 'var(--text-muted)' }}>₹{product.price.toLocaleString()}</span>
                                <span className="px-2 py-1 rounded-lg text-sm font-bold text-white" style={{ background: '#333' }}>{discount}% off</span>
                            </>
                        )}
                    </div>

                    {/* Highlights */}
                    {product.highlights?.length > 0 && (
                        <div>
                            <h3 className="text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Highlights</h3>
                            <ul className="space-y-1">
                                {product.highlights.map((h, i) => (
                                    <li key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                                        <span style={{ color: '#333' }}>✓</span> {h}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Stock */}
                    <p className="text-sm font-medium" style={{ color: product.stock > 0 ? '#333' : '#dc2626' }}>
                        {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
                    </p>

                    {/* Quantity & Actions */}
                    {product.stock > 0 && (
                        <div className="flex items-center gap-4 flex-wrap">
                            <div className="flex items-center rounded-xl overflow-hidden" style={{ border: '1px solid var(--border-color)' }}>
                                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-3 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800" style={{ color: 'var(--text-primary)', background: 'var(--bg-secondary)' }}>
                                    <FiMinus size={16} />
                                </button>
                                <span className="px-5 py-3 text-sm font-semibold" style={{ color: 'var(--text-primary)', background: 'var(--bg-primary)' }}>{quantity}</span>
                                <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="px-4 py-3 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800" style={{ color: 'var(--text-primary)', background: 'var(--bg-secondary)' }}>
                                    <FiPlus size={16} />
                                </button>
                            </div>



                            <GradientButton onClick={handleAddToCart} className="text-sm font-bold shadow-lg">
                                <FiShoppingCart size={18} /> Add to Cart
                            </GradientButton>

                            <button onClick={handleWishlist}
                                className="p-3.5 rounded-xl transition-all hover:scale-105 active:scale-95" style={{ border: '1px solid var(--border-color)', color: 'var(--text-secondary)', background: 'var(--bg-card)', boxShadow: 'var(--shadow-sm)' }}>
                                <FiHeart size={20} />
                            </button>
                        </div>
                    )}

                    {/* Services */}
                    <div className="grid grid-cols-3 gap-3 pt-4" style={{ borderTop: '1px solid var(--border-color)' }}>
                        {[
                            { icon: FiTruck, text: 'Free Delivery' },
                            { icon: FiRefreshCw, text: '7 Day Return' },
                            { icon: FiShield, text: 'Warranty' },
                        ].map((s, i) => (
                            <div key={i} className="flex flex-col items-center gap-1 text-center py-3 rounded-xl" style={{ background: 'var(--bg-secondary)' }}>
                                <s.icon size={18} style={{ color: '#555' }} />
                                <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{s.text}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Tabs: Description / Specifications / Reviews */}
            <div className="mt-12">
                <div className="flex gap-4 mb-6" style={{ borderBottom: '1px solid var(--border-color)' }}>
                    {['description', 'specifications', 'reviews'].map((tab) => (
                        <button key={tab} onClick={() => setActiveTab(tab)}
                            className="px-4 py-3 text-sm font-medium capitalize transition-colors"
                            style={{
                                color: activeTab === tab ? '#111' : 'var(--text-muted)',
                                borderBottom: activeTab === tab ? '2px solid #111' : '2px solid transparent',
                            }}>
                            {tab}
                        </button>
                    ))}
                </div>

                {activeTab === 'description' && (
                    <div className="rounded-xl p-6" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
                        <p className="text-sm leading-7" style={{ color: 'var(--text-secondary)' }}>{product.description}</p>
                    </div>
                )}

                {activeTab === 'specifications' && (
                    <div className="rounded-xl overflow-hidden" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
                        {product.specifications?.length > 0 ? product.specifications.map((spec, i) => (
                            <div key={i} className="flex" style={{ borderBottom: i < product.specifications.length - 1 ? '1px solid var(--border-color)' : 'none' }}>
                                <div className="w-1/3 px-4 py-3 text-sm font-medium" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>{spec.key}</div>
                                <div className="w-2/3 px-4 py-3 text-sm" style={{ color: 'var(--text-secondary)' }}>{spec.value}</div>
                            </div>
                        )) : <p className="p-6 text-sm" style={{ color: 'var(--text-muted)' }}>No specifications available</p>}
                    </div>
                )}

                {activeTab === 'reviews' && (
                    <div className="rounded-xl p-6" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Reviews will appear here once customers leave feedback.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductDetailPage;
