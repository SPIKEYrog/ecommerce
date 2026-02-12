import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMapPin, FiCreditCard, FiCheck, FiShield, FiX, FiArrowLeft } from 'react-icons/fi';
import { createOrder } from '../features/orderSlice';
import { clearCartItems } from '../features/cartSlice';
import api from '../services/api';
import toast from 'react-hot-toast';

const CheckoutPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { cart } = useSelector((s) => s.cart);
    const { user } = useSelector((s) => s.auth);
    const { loading } = useSelector((s) => s.orders);
    const [step, setStep] = useState(1);
    const [address, setAddress] = useState({ street: '', city: '', state: '', zipCode: '', country: 'India', phone: '' });
    const [paymentMethod, setPaymentMethod] = useState('razorpay');
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [processing, setProcessing] = useState(false);
    const [paymentStep, setPaymentStep] = useState(0); // 0=init, 1=processing, 2=success

    const subtotal = cart?.totalPrice || 0;
    const shipping = subtotal > 500 ? 0 : 40;
    const tax = Math.round(subtotal * 0.18);
    const total = subtotal + shipping + tax;

    const handlePlaceOrder = async () => {
        if (!address.street || !address.city || !address.state || !address.zipCode || !address.phone) {
            return toast.error('Please fill in all address fields');
        }

        if (paymentMethod === 'razorpay') {
            setShowPaymentModal(true);
            setPaymentStep(0);
        } else {
            // COD flow
            try {
                await dispatch(createOrder({ shippingAddress: address, paymentMethod: 'cod' })).unwrap();
                dispatch(clearCartItems());
                toast.success('Order placed successfully!');
                navigate('/orders');
            } catch (err) {
                toast.error(err || 'Failed to place order');
            }
        }
    };

    const processRazorpayPayment = async () => {
        setPaymentStep(1);
        setProcessing(true);

        try {
            // Step 1: Create Razorpay order
            const { data: payData } = await api.post('/payments/create-order', { amount: total });

            // Step 2: Create our order
            const orderResult = await dispatch(createOrder({
                shippingAddress: address,
                paymentMethod: 'razorpay',
                paymentInfo: {
                    razorpayOrderId: payData.order.id,
                    amount: total,
                },
            })).unwrap();

            // Simulate payment processing delay
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Step 3: Verify payment (mock)
            await api.post('/payments/verify', {
                razorpay_order_id: payData.order.id,
                razorpay_payment_id: 'pay_mock_' + Date.now(),
                razorpay_signature: 'sig_mock_' + Date.now(),
                orderId: orderResult.order._id,
            });

            setPaymentStep(2);
            dispatch(clearCartItems());

            // Auto-redirect after success
            setTimeout(() => {
                setShowPaymentModal(false);
                toast.success('Payment successful! Order placed.');
                navigate('/orders');
            }, 2000);

        } catch (err) {
            setShowPaymentModal(false);
            toast.error(err?.message || 'Payment failed. Please try again.');
        }
        setProcessing(false);
    };

    const steps = [
        { num: 1, label: 'Shipping', icon: FiMapPin },
        { num: 2, label: 'Payment', icon: FiCreditCard },
        { num: 3, label: 'Review', icon: FiCheck },
    ];

    return (
        <div className="container py-8 max-w-3xl mx-auto">
            {/* Steps */}
            <div className="flex items-center justify-center mb-8 gap-2">
                {steps.map((s, i) => (
                    <div key={s.num} className="flex items-center">
                        <div className="flex items-center gap-2 cursor-pointer" onClick={() => step > s.num && setStep(s.num)}>
                            <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all"
                                style={{ background: step >= s.num ? '#111' : 'var(--bg-secondary)', color: step >= s.num ? '#fff' : 'var(--text-muted)', border: `1.5px solid ${step >= s.num ? '#111' : 'var(--border-color)'}` }}>
                                {step > s.num ? <FiCheck size={16} /> : s.num}
                            </div>
                            <span className="text-sm font-medium hidden sm:block" style={{ color: step >= s.num ? 'var(--text-primary)' : 'var(--text-muted)' }}>{s.label}</span>
                        </div>
                        {i < steps.length - 1 && <div className="w-12 h-0.5 mx-2" style={{ background: step > s.num ? '#111' : 'var(--border-color)' }}></div>}
                    </div>
                ))}
            </div>

            <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                className="rounded-2xl p-6" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>

                {/* Step 1: Shipping */}
                {step === 1 && (
                    <div>
                        <h2 className="text-xl font-bold mb-5 flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>
                            <FiMapPin /> Shipping Address
                        </h2>
                        <div className="grid sm:grid-cols-2 gap-4">
                            {[
                                { label: 'Street Address', key: 'street', full: true, placeholder: '123 Main Street, Apt 4B' },
                                { label: 'City', key: 'city', placeholder: 'Mumbai' },
                                { label: 'State', key: 'state', placeholder: 'Maharashtra' },
                                { label: 'ZIP Code', key: 'zipCode', placeholder: '400001' },
                                { label: 'Country', key: 'country', placeholder: 'India' },
                                { label: 'Phone', key: 'phone', placeholder: '+91 98765 43210' },
                            ].map((f) => (
                                <div key={f.key} className={f.full ? 'sm:col-span-2' : ''}>
                                    <label className="text-xs font-semibold uppercase tracking-wider mb-1.5 block" style={{ color: 'var(--text-muted)' }}>{f.label}</label>
                                    <input type="text" required value={address[f.key]} onChange={(e) => setAddress({ ...address, [f.key]: e.target.value })}
                                        placeholder={f.placeholder}
                                        className="w-full px-4 py-3 rounded-xl text-sm outline-none input-premium" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
                                </div>
                            ))}
                        </div>
                        <button onClick={() => setStep(2)} className="mt-6 px-8 py-3 rounded-xl text-sm font-bold text-white btn-primary">
                            Continue to Payment →
                        </button>
                    </div>
                )}

                {/* Step 2: Payment */}
                {step === 2 && (
                    <div>
                        <h2 className="text-xl font-bold mb-5 flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>
                            <FiCreditCard /> Payment Method
                        </h2>
                        <div className="space-y-3">
                            {[
                                { value: 'razorpay', label: 'Pay with Razorpay', desc: 'Cards, UPI, NetBanking, Wallets', icon: '💳' },
                                { value: 'cod', label: 'Cash on Delivery', desc: 'Pay when you receive the order', icon: '💵' },
                            ].map((m) => (
                                <motion.button key={m.value} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
                                    onClick={() => setPaymentMethod(m.value)}
                                    className="w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all"
                                    style={{ border: `2px solid ${paymentMethod === m.value ? '#111' : 'var(--border-color)'}`, background: paymentMethod === m.value ? '#f5f5f5' : 'var(--bg-primary)' }}>
                                    <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center" style={{ borderColor: paymentMethod === m.value ? '#111' : 'var(--text-muted)' }}>
                                        {paymentMethod === m.value && <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#111' }}></div>}
                                    </div>
                                    <span className="text-2xl">{m.icon}</span>
                                    <div>
                                        <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{m.label}</p>
                                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{m.desc}</p>
                                    </div>
                                </motion.button>
                            ))}
                        </div>
                        <div className="flex gap-3 mt-6">
                            <button onClick={() => setStep(1)} className="px-6 py-3 rounded-xl text-sm font-medium flex items-center gap-2" style={{ border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}>
                                <FiArrowLeft size={14} /> Back
                            </button>
                            <button onClick={() => setStep(3)} className="px-8 py-3 rounded-xl text-sm font-bold text-white btn-primary">Review Order →</button>
                        </div>
                    </div>
                )}

                {/* Step 3: Review */}
                {step === 3 && (
                    <div>
                        <h2 className="text-xl font-bold mb-5" style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>Order Review</h2>

                        {/* Items preview */}
                        <div className="space-y-3 mb-4">
                            {cart?.items?.slice(0, 3).map((item, i) => (
                                <div key={i} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'var(--bg-secondary)' }}>
                                    <img src={item.product?.images?.[0]?.url} alt="" className="w-12 h-12 rounded-lg object-cover" />
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>{item.product?.name}</p>
                                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Qty: {item.quantity}</p>
                                    </div>
                                    <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>₹{(item.price * item.quantity).toLocaleString()}</p>
                                </div>
                            ))}
                            {cart?.items?.length > 3 && (
                                <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>+{cart.items.length - 3} more items</p>
                            )}
                        </div>

                        <div className="space-y-3 mb-6">
                            <div className="p-4 rounded-xl" style={{ background: 'var(--bg-secondary)' }}>
                                <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>Shipping</p>
                                <p className="text-sm" style={{ color: 'var(--text-primary)' }}>{address.street}, {address.city}, {address.state} {address.zipCode}</p>
                                <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{address.phone}</p>
                            </div>
                            <div className="p-4 rounded-xl" style={{ background: 'var(--bg-secondary)' }}>
                                <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>Payment</p>
                                <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{paymentMethod === 'razorpay' ? '💳 Razorpay (Cards, UPI, NetBanking)' : '💵 Cash on Delivery'}</p>
                            </div>
                            <div className="p-4 rounded-xl space-y-2" style={{ background: 'var(--bg-secondary)' }}>
                                <div className="flex justify-between text-sm"><span style={{ color: 'var(--text-muted)' }}>Subtotal</span><span style={{ color: 'var(--text-primary)' }}>₹{subtotal.toLocaleString()}</span></div>
                                <div className="flex justify-between text-sm"><span style={{ color: 'var(--text-muted)' }}>Shipping</span><span style={{ color: shipping === 0 ? '#2d2d2d' : 'var(--text-primary)' }}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span></div>
                                <div className="flex justify-between text-sm"><span style={{ color: 'var(--text-muted)' }}>Tax (18% GST)</span><span style={{ color: 'var(--text-primary)' }}>₹{tax.toLocaleString()}</span></div>
                                <div className="flex justify-between text-lg font-extrabold pt-3 mt-2" style={{ borderTop: '1px solid var(--border-color)' }}>
                                    <span>Total</span><span>₹{total.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button onClick={() => setStep(2)} className="px-6 py-3 rounded-xl text-sm font-medium flex items-center gap-2" style={{ border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}>
                                <FiArrowLeft size={14} /> Back
                            </button>
                            <motion.button onClick={handlePlaceOrder} disabled={loading} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                                className="flex-1 py-3 rounded-xl text-sm font-bold text-white disabled:opacity-50 btn-primary flex items-center justify-center gap-2">
                                <FiShield size={16} />
                                <span>{loading ? 'Processing...' : paymentMethod === 'razorpay' ? 'Pay ₹' + total.toLocaleString() : 'Place Order (COD)'}</span>
                            </motion.button>
                        </div>
                    </div>
                )}
            </motion.div>

            {/* ══ Razorpay Payment Modal ══ */}
            <AnimatePresence>
                {showPaymentModal && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                        style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}>
                        <motion.div initial={{ opacity: 0, scale: 0.9, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}
                            className="w-full max-w-sm rounded-2xl overflow-hidden" style={{ background: '#fff', boxShadow: '0 30px 60px rgba(0,0,0,0.3)' }}>

                            {/* Modal Header — Razorpay style */}
                            <div className="p-4 text-white" style={{ background: '#111' }}>
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-extrabold" style={{ background: 'rgba(255,255,255,0.2)' }}>R</div>
                                        <span className="font-bold text-sm">Razorpay</span>
                                    </div>
                                    {paymentStep === 0 && (
                                        <button onClick={() => setShowPaymentModal(false)} className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.15)' }}>
                                            <FiX size={14} />
                                        </button>
                                    )}
                                </div>
                                <p className="text-xs opacity-60">eKart Store</p>
                                <p className="text-2xl font-extrabold mt-1">₹{total.toLocaleString()}</p>
                            </div>

                            <div className="p-5">
                                {/* Step 0: Payment options */}
                                {paymentStep === 0 && (
                                    <div className="space-y-3">
                                        <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: '#999' }}>Choose payment method</p>
                                        {[
                                            { label: 'UPI', desc: 'Google Pay, PhonePe, Paytm', icon: '📱' },
                                            { label: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay', icon: '💳' },
                                            { label: 'Net Banking', desc: 'All major banks', icon: '🏦' },
                                            { label: 'Wallet', desc: 'Paytm, Amazon Pay', icon: '👛' },
                                        ].map((opt, i) => (
                                            <motion.button key={i} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                                                onClick={processRazorpayPayment}
                                                className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all"
                                                style={{ border: '1px solid #e0e0e0', background: '#fafafa' }}>
                                                <span className="text-xl">{opt.icon}</span>
                                                <div>
                                                    <p className="text-sm font-bold" style={{ color: '#111' }}>{opt.label}</p>
                                                    <p className="text-xs" style={{ color: '#999' }}>{opt.desc}</p>
                                                </div>
                                            </motion.button>
                                        ))}
                                        <div className="flex items-center gap-2 mt-3 justify-center">
                                            <FiShield size={12} style={{ color: '#999' }} />
                                            <span className="text-xs" style={{ color: '#999' }}>Secured by Razorpay</span>
                                        </div>
                                    </div>
                                )}

                                {/* Step 1: Processing */}
                                {paymentStep === 1 && (
                                    <div className="text-center py-8">
                                        <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ border: '3px solid #e0e0e0', borderTopColor: '#111', animation: 'spin 1s linear infinite' }}>
                                        </div>
                                        <p className="text-sm font-bold" style={{ color: '#111' }}>Processing Payment...</p>
                                        <p className="text-xs mt-2" style={{ color: '#999' }}>Please don't close this window</p>
                                        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                                    </div>
                                )}

                                {/* Step 2: Success */}
                                {paymentStep === 2 && (
                                    <div className="text-center py-8">
                                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                                            className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ background: '#111' }}>
                                            <FiCheck size={28} color="#fff" />
                                        </motion.div>
                                        <p className="text-lg font-extrabold" style={{ color: '#111' }}>Payment Successful!</p>
                                        <p className="text-sm mt-1" style={{ color: '#999' }}>₹{total.toLocaleString()} paid to eKart Store</p>
                                        <p className="text-xs mt-3" style={{ color: '#bbb' }}>Redirecting to your orders...</p>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CheckoutPage;
