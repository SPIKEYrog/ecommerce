import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag, FiArrowRight } from 'react-icons/fi';
import { fetchCart, updateCartItem, removeFromCart } from '../features/cartSlice';
import toast from 'react-hot-toast';

const CartPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { cart, loading } = useSelector((s) => s.cart);
    const { isAuthenticated } = useSelector((s) => s.auth);

    useEffect(() => {
        if (isAuthenticated) dispatch(fetchCart());
    }, [dispatch, isAuthenticated]);

    const handleQuantity = (productId, quantity) => {
        if (quantity < 1) return;
        dispatch(updateCartItem({ productId, quantity }));
    };

    const handleRemove = (productId) => {
        dispatch(removeFromCart(productId));
        toast.success('Item removed from cart');
    };

    const subtotal = cart?.totalPrice || 0;
    const shipping = subtotal > 500 ? 0 : 40;
    const tax = Math.round(subtotal * 0.18);
    const total = subtotal + shipping + tax;

    if (!isAuthenticated) {
        return (
            <div className="container py-20 text-center">
                <p className="text-6xl mb-4">🛒</p>
                <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Please login to view your cart</h2>
                <Link to="/login" className="inline-flex items-center gap-2 mt-4 px-6 py-3 rounded-xl text-sm font-bold text-white" style={{ background: '#111', textDecoration: 'none' }}>
                    Login <FiArrowRight />
                </Link>
            </div>
        );
    }

    if (!cart?.items?.length) {
        return (
            <div className="container py-20 text-center">
                <p className="text-6xl mb-4">🛒</p>
                <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Your cart is empty</h2>
                <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>Add some products to get started</p>
                <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white" style={{ background: '#111', textDecoration: 'none' }}>
                    <FiShoppingBag /> Browse Products
                </Link>
            </div>
        );
    }

    return (
        <div className="container py-8">
            <h1 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>Shopping Cart ({cart.totalItems} items)</h1>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-4">
                    {cart.items.map((item, i) => (
                        <motion.div key={item.product?._id || i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                            className="flex gap-4 p-4 rounded-xl" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
                            <Link to={`/products/${item.product?._id}`} className="shrink-0">
                                <img src={item.product?.images?.[0]?.url || 'https://placehold.co/100/e2e8f0/64748b?text=Item'}
                                    alt={item.product?.name} className="w-24 h-24 object-cover rounded-lg" />
                            </Link>
                            <div className="flex-1 min-w-0">
                                <Link to={`/products/${item.product?._id}`} className="text-sm font-medium block mb-1" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>
                                    {item.product?.name || 'Product'}
                                </Link>
                                <p className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>₹{(item.price * item.quantity).toLocaleString()}</p>
                                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>₹{item.price.toLocaleString()} each</p>

                                <div className="flex items-center justify-between mt-3">
                                    <div className="flex items-center rounded-lg overflow-hidden" style={{ border: '1px solid var(--border-color)' }}>
                                        <button onClick={() => handleQuantity(item.product?._id, item.quantity - 1)} className="px-2 py-1" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                                            <FiMinus size={14} />
                                        </button>
                                        <span className="px-3 py-1 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{item.quantity}</span>
                                        <button onClick={() => handleQuantity(item.product?._id, item.quantity + 1)} className="px-2 py-1" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                                            <FiPlus size={14} />
                                        </button>
                                    </div>
                                    <button onClick={() => handleRemove(item.product?._id)} className="p-2 rounded-lg transition-colors" style={{ color: '#ef4444' }}>
                                        <FiTrash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <div className="rounded-xl p-5 sticky top-24" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
                        <h3 className="text-lg font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Order Summary</h3>
                        <div className="space-y-3 mb-4" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                            <div className="flex justify-between text-sm">
                                <span style={{ color: 'var(--text-secondary)' }}>Subtotal ({cart.totalItems} items)</span>
                                <span style={{ color: 'var(--text-primary)' }}>₹{subtotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span style={{ color: 'var(--text-secondary)' }}>Shipping</span>
                                <span style={{ color: shipping === 0 ? '#10b981' : 'var(--text-primary)' }}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span style={{ color: 'var(--text-secondary)' }}>Tax (18% GST)</span>
                                <span style={{ color: 'var(--text-primary)' }}>₹{tax.toLocaleString()}</span>
                            </div>
                        </div>
                        <div className="flex justify-between text-lg font-bold mb-4">
                            <span style={{ color: 'var(--text-primary)' }}>Total</span>
                            <span style={{ color: 'var(--text-primary)' }}>₹{total.toLocaleString()}</span>
                        </div>
                        <button onClick={() => navigate('/checkout')}
                            className="w-full py-3 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2"
                            style={{ background: '#111' }}>
                            Proceed to Checkout <FiArrowRight />
                        </button>
                        {subtotal <= 500 && (
                            <p className="text-xs text-center mt-3" style={{ color: 'var(--text-muted)' }}>
                                Add ₹{500 - subtotal} more for free shipping!
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
