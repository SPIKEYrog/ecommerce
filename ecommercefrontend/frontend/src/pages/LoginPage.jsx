import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiLock, FiArrowRight, FiEye, FiEyeOff, FiShoppingBag, FiZap, FiShield, FiTruck } from 'react-icons/fi';
import { loginUser, clearAuthError } from '../features/authSlice';
import toast from 'react-hot-toast';

const LoginPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error, isAuthenticated } = useSelector((s) => s.auth);
    const [form, setForm] = useState({ email: '', password: '' });
    const [showPwd, setShowPwd] = useState(false);
    const [focusedField, setFocusedField] = useState(null);

    useEffect(() => { if (isAuthenticated) navigate('/'); }, [isAuthenticated, navigate]);
    useEffect(() => { if (error) { toast.error(error); dispatch(clearAuthError()); } }, [error, dispatch]);

    const handleSubmit = (e) => { e.preventDefault(); dispatch(loginUser(form)); };

    const fillDemo = (email, password) => {
        setForm({ email, password });
        toast.success('Demo credentials filled!');
    };

    const features = [
        { icon: FiZap, title: 'Lightning Fast', desc: 'Instant checkout experience' },
        { icon: FiShield, title: 'Secure Payments', desc: '256-bit SSL encryption' },
        { icon: FiTruck, title: 'Free Delivery', desc: 'On orders above ₹499' },
    ];

    return (
        <div className="min-h-screen flex" style={{ background: 'var(--bg-primary)' }}>
            {/* ── Left Panel: Branding ── */}
            <div className="hidden lg:flex lg:w-[55%] relative overflow-hidden auth-bg items-center justify-center p-12">
                {/* Floating Blobs */}
                <div className="absolute top-[-10%] left-[-5%] w-72 h-72 rounded-full opacity-20 animate-blob" style={{ background: 'rgba(255,255,255,0.3)' }} />
                <div className="absolute bottom-[10%] right-[-5%] w-96 h-96 rounded-full opacity-15 animate-blob" style={{ background: 'rgba(255,255,255,0.2)', animationDelay: '2s' }} />
                <div className="absolute top-[40%] left-[60%] w-48 h-48 rounded-full opacity-10 animate-blob" style={{ background: 'rgba(255,255,255,0.4)', animationDelay: '4s' }} />

                {/* Decorative Grid */}
                <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

                <div className="relative z-10 text-white max-w-lg">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-extrabold" style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)' }}>
                                <FiShoppingBag />
                            </div>
                            <span className="text-3xl font-extrabold tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>eKart</span>
                        </div>

                        <h1 className="text-4xl font-extrabold leading-tight mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                            Shop Smarter,<br />
                            <span style={{ background: 'linear-gradient(90deg, #ccc, #fff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                Live Better.
                            </span>
                        </h1>
                        <p className="text-lg opacity-80 mb-10 leading-relaxed">
                            Discover millions of products from trusted sellers with the best deals and fastest delivery.
                        </p>
                    </motion.div>

                    <div className="space-y-4">
                        {features.map((f, i) => (
                            <motion.div key={i} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.15, duration: 0.5 }}
                                className="flex items-center gap-4 p-4 rounded-2xl" style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)' }}>
                                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(255,255,255,0.2)' }}>
                                    <f.icon size={20} />
                                </div>
                                <div>
                                    <p className="font-semibold text-sm">{f.title}</p>
                                    <p className="text-xs opacity-70">{f.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Stats */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
                        className="flex gap-8 mt-10 pt-8" style={{ borderTop: '1px solid rgba(255,255,255,0.15)' }}>
                        {[['10M+', 'Products'], ['5M+', 'Customers'], ['50K+', 'Sellers']].map(([num, label], i) => (
                            <div key={i}>
                                <p className="text-2xl font-extrabold">{num}</p>
                                <p className="text-xs opacity-60">{label}</p>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* ── Right Panel: Login Form ── */}
            <div className="flex-1 flex items-center justify-center p-6 sm:p-10 relative overflow-hidden">
                {/* Subtle background decoration */}
                <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5" style={{ background: 'radial-gradient(circle, #555, transparent)', transform: 'translate(30%, -30%)' }} />
                <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-5" style={{ background: 'radial-gradient(circle, #888, transparent)', transform: 'translate(-30%, 30%)' }} />

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                    className="w-full max-w-md relative z-10">

                    {/* Mobile Logo */}
                    <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white text-xl font-extrabold" style={{ background: '#111' }}>
                            <FiShoppingBag />
                        </div>
                        <span className="text-2xl font-extrabold" style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>eKart</span>
                    </div>

                    <h2 className="text-3xl font-extrabold mb-2" style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>Welcome back</h2>
                    <p className="mb-8" style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Sign in to continue shopping</p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Email */}
                        <div>
                            <label className="text-xs font-semibold uppercase tracking-wider mb-1.5 block" style={{ color: focusedField === 'email' ? 'var(--color-primary)' : 'var(--text-muted)' }}>Email Address</label>
                            <div className="flex items-center rounded-2xl px-4 input-premium" style={{ background: 'var(--bg-secondary)', borderColor: focusedField === 'email' ? '#111' : 'var(--border-color)', boxShadow: focusedField === 'email' ? '0 0 0 3px rgba(0,0,0,0.06)' : 'none' }}>
                                <FiMail size={18} style={{ color: focusedField === 'email' ? 'var(--color-primary)' : 'var(--text-muted)', transition: 'color 0.3s' }} />
                                <input type="email" required placeholder="you@example.com" value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    onFocus={() => setFocusedField('email')} onBlur={() => setFocusedField(null)}
                                    className="w-full px-3 py-3.5 text-sm outline-none" style={{ background: 'transparent', color: 'var(--text-primary)' }} />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <div className="flex justify-between items-center mb-1.5">
                                <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: focusedField === 'password' ? 'var(--color-primary)' : 'var(--text-muted)' }}>Password</label>
                                <button type="button" className="text-xs font-medium" style={{ color: 'var(--color-primary)' }}>Forgot?</button>
                            </div>
                            <div className="flex items-center rounded-2xl px-4 input-premium" style={{ background: 'var(--bg-secondary)', borderColor: focusedField === 'password' ? '#111' : 'var(--border-color)', boxShadow: focusedField === 'password' ? '0 0 0 3px rgba(0,0,0,0.06)' : 'none' }}>
                                <FiLock size={18} style={{ color: focusedField === 'password' ? 'var(--color-primary)' : 'var(--text-muted)', transition: 'color 0.3s' }} />
                                <input type={showPwd ? 'text' : 'password'} required placeholder="••••••••" value={form.password}
                                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                                    onFocus={() => setFocusedField('password')} onBlur={() => setFocusedField(null)}
                                    className="w-full px-3 py-3.5 text-sm outline-none" style={{ background: 'transparent', color: 'var(--text-primary)' }} />
                                <button type="button" onClick={() => setShowPwd(!showPwd)} style={{ color: 'var(--text-muted)' }}>
                                    {showPwd ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Submit */}
                        <motion.button type="submit" disabled={loading} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                            className="w-full py-3.5 rounded-2xl text-sm font-bold text-white flex items-center justify-center gap-2 disabled:opacity-50 btn-primary">
                            <span>{loading ? 'Signing in...' : 'Sign In'}</span>
                            {!loading && <FiArrowRight size={16} />}
                        </motion.button>
                    </form>

                    {/* Divider */}
                    <div className="flex items-center gap-3 my-6">
                        <div className="flex-1 h-px" style={{ background: 'var(--border-color)' }} />
                        <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>Quick Demo Login</span>
                        <div className="flex-1 h-px" style={{ background: 'var(--border-color)' }} />
                    </div>

                    {/* Demo Accounts */}
                    <div className="grid grid-cols-3 gap-2">
                        {[
                            { label: '👤 User', email: 'user@ecommerce.com', pw: 'user123', color: '#333' },
                            { label: '📦 Seller', email: 'seller@ecommerce.com', pw: 'seller123', color: '#555' },
                            { label: '🔑 Admin', email: 'admin@ecommerce.com', pw: 'admin123', color: '#111' },
                        ].map((demo) => (
                            <motion.button key={demo.label} type="button" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                                onClick={() => fillDemo(demo.email, demo.pw)}
                                className="py-2.5 px-3 rounded-xl text-xs font-bold transition-all"
                                style={{ background: 'var(--bg-secondary)', color: demo.color, border: `1.5px solid ${demo.color}22` }}>
                                {demo.label}
                            </motion.button>
                        ))}
                    </div>

                    {/* Sign Up Link */}
                    <p className="text-center text-sm mt-8" style={{ color: 'var(--text-muted)' }}>
                        Don't have an account?{' '}
                        <Link to="/register" className="font-bold" style={{ color: 'var(--color-primary)', textDecoration: 'none' }}>
                            Create one free →
                        </Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default LoginPage;
