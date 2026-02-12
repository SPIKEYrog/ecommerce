import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiLock, FiArrowRight, FiEye, FiEyeOff, FiShoppingBag, FiCheckCircle } from 'react-icons/fi';
import { registerUser, clearAuthError } from '../features/authSlice';
import toast from 'react-hot-toast';

const RegisterPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error, isAuthenticated } = useSelector((s) => s.auth);
    const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', role: 'user' });
    const [showPwd, setShowPwd] = useState(false);
    const [focusedField, setFocusedField] = useState(null);

    useEffect(() => { if (isAuthenticated) navigate('/'); }, [isAuthenticated, navigate]);
    useEffect(() => { if (error) { toast.error(error); dispatch(clearAuthError()); } }, [error, dispatch]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (form.password !== form.confirmPassword) return toast.error('Passwords do not match');
        if (form.password.length < 6) return toast.error('Password must be at least 6 characters');
        dispatch(registerUser({ name: form.name, email: form.email, password: form.password, role: form.role }));
    };

    const passStrength = form.password.length === 0 ? 0 : form.password.length < 6 ? 1 : form.password.length < 10 ? 2 : 3;
    const strengthColors = ['', '#dc2626', '#888', '#333'];
    const strengthLabels = ['', 'Weak', 'Good', 'Strong'];

    const roles = [
        { value: 'user', icon: '🛒', title: 'Buyer', desc: 'Shop from millions of products' },
        { value: 'seller', icon: '📦', title: 'Seller', desc: 'Sell your products & grow' },
    ];

    const benefits = ['Free shipping on first order', '24/7 customer support', 'Exclusive member deals', 'Easy returns & refunds'];

    return (
        <div className="min-h-screen flex" style={{ background: 'var(--bg-primary)' }}>
            {/* ── Left Panel: Branding ── */}
            <div className="hidden lg:flex lg:w-[55%] relative overflow-hidden items-center justify-center p-12"
                style={{ background: 'linear-gradient(135deg, #111 0%, #333 35%, #222 65%, #444 100%)', backgroundSize: '400% 400%', animation: 'gradientShift 12s ease infinite' }}>

                {/* Floating Blobs */}
                <div className="absolute top-[-5%] right-[-5%] w-80 h-80 rounded-full opacity-20 animate-blob" style={{ background: 'rgba(255,255,255,0.3)' }} />
                <div className="absolute bottom-[5%] left-[-5%] w-72 h-72 rounded-full opacity-15 animate-blob" style={{ background: 'rgba(255,255,255,0.2)', animationDelay: '3s' }} />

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
                            Start Your<br />
                            <span style={{ background: 'linear-gradient(90deg, #ccc, #fff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                Shopping Journey
                            </span>
                        </h1>
                        <p className="text-lg opacity-80 mb-10 leading-relaxed">
                            Join millions of happy customers and sellers on India's most loved marketplace.
                        </p>
                    </motion.div>

                    <div className="space-y-3">
                        {benefits.map((b, i) => (
                            <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.1 }}
                                className="flex items-center gap-3">
                                <FiCheckCircle size={18} style={{ color: '#ccc' }} />
                                <span className="text-sm opacity-90">{b}</span>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
                        className="mt-10 p-5 rounded-2xl" style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)' }}>
                        <p className="text-sm font-medium opacity-90 mb-1">🎉 Limited time offer!</p>
                        <p className="text-xs opacity-60">Get 20% off your first order when you sign up today.</p>
                    </motion.div>
                </div>
            </div>

            {/* ── Right Panel: Register Form ── */}
            <div className="flex-1 flex items-center justify-center p-6 sm:p-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5" style={{ background: 'radial-gradient(circle, #555, transparent)', transform: 'translate(30%, -30%)' }} />

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                    className="w-full max-w-md relative z-10">

                    <div className="lg:hidden flex items-center gap-3 mb-6 justify-center">
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white text-xl" style={{ background: '#111' }}>
                            <FiShoppingBag />
                        </div>
                        <span className="text-2xl font-extrabold" style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>eKart</span>
                    </div>

                    <h2 className="text-3xl font-extrabold mb-2" style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>Create account</h2>
                    <p className="mb-6" style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Join the eKart community today</p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Name & Email */}
                        {[
                            { key: 'name', icon: FiUser, type: 'text', placeholder: 'Full Name', label: 'Full Name' },
                            { key: 'email', icon: FiMail, type: 'email', placeholder: 'you@example.com', label: 'Email Address' },
                        ].map((field) => (
                            <div key={field.key}>
                                <label className="text-xs font-semibold uppercase tracking-wider mb-1.5 block" style={{ color: focusedField === field.key ? 'var(--color-primary)' : 'var(--text-muted)' }}>{field.label}</label>
                                <div className="flex items-center rounded-2xl px-4 input-premium" style={{ background: 'var(--bg-secondary)', borderColor: focusedField === field.key ? 'var(--color-primary)' : 'var(--border-color)' }}>
                                    <field.icon size={18} style={{ color: focusedField === field.key ? 'var(--color-primary)' : 'var(--text-muted)' }} />
                                    <input type={field.type} required placeholder={field.placeholder} value={form[field.key]}
                                        onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                                        onFocus={() => setFocusedField(field.key)} onBlur={() => setFocusedField(null)}
                                        className="w-full px-3 py-3 text-sm outline-none" style={{ background: 'transparent', color: 'var(--text-primary)' }} />
                                </div>
                            </div>
                        ))}

                        {/* Password */}
                        <div>
                            <label className="text-xs font-semibold uppercase tracking-wider mb-1.5 block" style={{ color: focusedField === 'password' ? 'var(--color-primary)' : 'var(--text-muted)' }}>Password</label>
                            <div className="flex items-center rounded-2xl px-4 input-premium" style={{ background: 'var(--bg-secondary)', borderColor: focusedField === 'password' ? 'var(--color-primary)' : 'var(--border-color)' }}>
                                <FiLock size={18} style={{ color: focusedField === 'password' ? 'var(--color-primary)' : 'var(--text-muted)' }} />
                                <input type={showPwd ? 'text' : 'password'} required placeholder="Min 6 characters" value={form.password}
                                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                                    onFocus={() => setFocusedField('password')} onBlur={() => setFocusedField(null)}
                                    className="w-full px-3 py-3 text-sm outline-none" style={{ background: 'transparent', color: 'var(--text-primary)' }} />
                                <button type="button" onClick={() => setShowPwd(!showPwd)} style={{ color: 'var(--text-muted)' }}>
                                    {showPwd ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                                </button>
                            </div>
                            {/* Strength bar */}
                            {form.password.length > 0 && (
                                <div className="flex items-center gap-2 mt-2">
                                    <div className="flex-1 flex gap-1">
                                        {[1, 2, 3].map((l) => (
                                            <div key={l} className="h-1 flex-1 rounded-full transition-all" style={{ background: passStrength >= l ? strengthColors[passStrength] : 'var(--border-color)' }} />
                                        ))}
                                    </div>
                                    <span className="text-xs font-medium" style={{ color: strengthColors[passStrength] }}>{strengthLabels[passStrength]}</span>
                                </div>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="text-xs font-semibold uppercase tracking-wider mb-1.5 block" style={{ color: focusedField === 'confirmPassword' ? 'var(--color-primary)' : 'var(--text-muted)' }}>Confirm Password</label>
                            <div className="flex items-center rounded-2xl px-4 input-premium" style={{ background: 'var(--bg-secondary)', borderColor: focusedField === 'confirmPassword' ? 'var(--color-primary)' : 'var(--border-color)' }}>
                                <FiLock size={18} style={{ color: focusedField === 'confirmPassword' ? 'var(--color-primary)' : 'var(--text-muted)' }} />
                                <input type="password" required placeholder="Re-enter password" value={form.confirmPassword}
                                    onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                                    onFocus={() => setFocusedField('confirmPassword')} onBlur={() => setFocusedField(null)}
                                    className="w-full px-3 py-3 text-sm outline-none" style={{ background: 'transparent', color: 'var(--text-primary)' }} />
                                {form.confirmPassword && form.password === form.confirmPassword && (
                                    <FiCheckCircle size={18} style={{ color: '#333' }} />
                                )}
                            </div>
                        </div>

                        {/* Role Selector */}
                        <div>
                            <label className="text-xs font-semibold uppercase tracking-wider mb-2 block" style={{ color: 'var(--text-muted)' }}>I want to</label>
                            <div className="grid grid-cols-2 gap-3">
                                {roles.map((r) => (
                                    <motion.button key={r.value} type="button" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                                        onClick={() => setForm({ ...form, role: r.value })}
                                        className="p-3 rounded-2xl text-left transition-all"
                                        style={{
                                            background: form.role === r.value ? '#111' : 'var(--bg-secondary)',
                                            color: form.role === r.value ? '#fff' : 'var(--text-primary)',
                                            border: `1.5px solid ${form.role === r.value ? 'transparent' : 'var(--border-color)'}`,
                                        }}>
                                        <span className="text-xl">{r.icon}</span>
                                        <p className="text-sm font-bold mt-1">{r.title}</p>
                                        <p className="text-xs mt-0.5" style={{ opacity: 0.7 }}>{r.desc}</p>
                                    </motion.button>
                                ))}
                            </div>
                        </div>

                        <motion.button type="submit" disabled={loading} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                            className="w-full py-3.5 rounded-2xl text-sm font-bold text-white flex items-center justify-center gap-2 disabled:opacity-50 btn-primary">
                            <span>{loading ? 'Creating account...' : 'Create Account'}</span>
                            {!loading && <FiArrowRight size={16} />}
                        </motion.button>
                    </form>

                    <p className="text-center text-sm mt-6" style={{ color: 'var(--text-muted)' }}>
                        Already have an account?{' '}
                        <Link to="/login" className="font-bold" style={{ color: 'var(--color-primary)', textDecoration: 'none' }}>Sign in →</Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default RegisterPage;
