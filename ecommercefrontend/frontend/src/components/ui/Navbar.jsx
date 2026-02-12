import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiShoppingCart, FiHeart, FiUser, FiSun, FiMoon, FiMenu, FiX, FiChevronDown, FiLogOut, FiPackage, FiSettings, FiGrid } from 'react-icons/fi';
import { toggleDarkMode, toggleMobileMenu, closeMobileMenu } from '../../features/uiSlice';
import { logoutUser } from '../../features/authSlice';
import { searchAutocomplete, clearSuggestions } from '../../features/productSlice';

const Navbar = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [showCategories, setShowCategories] = useState(false);
    const userMenuRef = useRef(null);
    const searchRef = useRef(null);

    const { darkMode, mobileMenuOpen } = useSelector((s) => s.ui);
    const { isAuthenticated, user } = useSelector((s) => s.auth);
    const { cart } = useSelector((s) => s.cart);
    const { suggestions } = useSelector((s) => s.products);
    const { categories } = useSelector((s) => s.categories);

    const hoverBg = darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(99,102,241,0.08)';
    const hoverColor = darkMode ? '#ffffff' : '#6366f1';

    useEffect(() => {
        const handleClick = (e) => {
            if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setShowUserMenu(false);
            if (searchRef.current && !searchRef.current.contains(e.target)) dispatch(clearSuggestions());
        };
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, [dispatch]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/products?keyword=${searchQuery}`);
            dispatch(clearSuggestions());
        }
    };

    const handleSearchInput = (e) => {
        const val = e.target.value;
        setSearchQuery(val);
        if (val.length >= 2) dispatch(searchAutocomplete(val));
        else dispatch(clearSuggestions());
    };

    const handleLogout = () => {
        dispatch(logoutUser());
        setShowUserMenu(false);
        navigate('/');
    };

    return (
        <header className="sticky top-0 z-50 w-full transition-all"
            style={{
                background: darkMode ? 'rgba(0, 0, 0, 0.9)' : 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(16px) saturate(180%)',
                WebkitBackdropFilter: 'blur(16px) saturate(180%)',
                borderBottom: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-sm)',
            }}>

            {/* Top Bar */}
            <div className="hidden lg:block text-center text-xs py-2 font-medium"
                style={{ background: darkMode ? '#ffffff' : 'var(--gradient-primary)', color: darkMode ? '#000000' : '#fff' }}>
                🎉 Free Shipping on orders above ₹500 | Use code <strong>FIRST10</strong> for 10% off
            </div>

            <div className="container">
                <div className="flex items-center justify-between h-16 gap-4">
                    {/* Mobile Menu Toggle */}
                    <button onClick={() => dispatch(toggleMobileMenu())}
                        className="lg:hidden p-2 rounded-lg hover:bg-black/5 transition-colors"
                        style={{ color: 'var(--text-primary)' }}>
                        {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                    </button>

                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2.5 shrink-0 group" style={{ textDecoration: 'none' }}>
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg transition-transform group-hover:scale-110"
                            style={{
                                background: darkMode ? '#ffffff' : 'var(--gradient-primary)',
                                color: darkMode ? '#000000' : '#ffffff',
                                boxShadow: 'var(--shadow-colored)'
                            }}>
                            E
                        </div>
                        <span className="hidden sm:block text-xl font-bold" style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>
                            eKart
                        </span>
                    </Link>

                    {/* Category Dropdown */}
                    <div className="hidden lg:block relative" onMouseEnter={() => setShowCategories(true)} onMouseLeave={() => setShowCategories(false)}>
                        <button className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all"
                            style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                            <FiGrid size={16} /> Categories <FiChevronDown size={14} />
                        </button>
                        <AnimatePresence>
                            {showCategories && (
                                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.15 }}
                                    className="absolute top-full left-0 mt-2 w-60 rounded-2xl py-2 z-50"
                                    style={{ background: 'var(--bg-card)', border: '1.5px solid var(--border-color)', boxShadow: 'var(--shadow-xl)' }}>
                                    {categories.map((cat) => (
                                        <Link key={cat._id} to={`/products?category=${cat._id}`} onClick={() => setShowCategories(false)}
                                            className="block px-5 py-3 text-sm font-medium transition-all rounded-lg mx-1"
                                            style={{ color: 'var(--text-primary)', textDecoration: 'none' }}
                                            onMouseEnter={(e) => { e.target.style.background = hoverBg; e.target.style.color = hoverColor; }}
                                            onMouseLeave={(e) => { e.target.style.background = 'transparent'; e.target.style.color = 'var(--text-primary)'; }}>
                                            {cat.name}
                                        </Link>
                                    ))}
                                    {categories.length === 0 && (
                                        <p className="px-5 py-3 text-sm" style={{ color: 'var(--text-muted)' }}>No categories yet</p>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Search Bar */}
                    <form onSubmit={handleSearch} ref={searchRef} className="hidden md:flex flex-1 max-w-xl relative">
                        <div className="flex w-full rounded-xl overflow-hidden transition-all"
                            style={{ border: '2px solid var(--border-color)' }}
                            onFocus={(e) => { e.currentTarget.style.borderColor = hoverColor; e.currentTarget.style.boxShadow = darkMode ? '0 0 0 4px rgba(255,255,255,0.06)' : '0 0 0 4px rgba(99,102,241,0.1)'; }}
                            onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border-color)'; e.currentTarget.style.boxShadow = 'none'; }}>
                            <input type="text" placeholder="Search for products, brands and more..." value={searchQuery} onChange={handleSearchInput}
                                className="flex-1 px-4 py-2.5 text-sm outline-none"
                                style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }} />
                            <button type="submit" className="px-5 transition-all"
                                style={{ background: darkMode ? '#ffffff' : 'var(--gradient-primary)', color: darkMode ? '#000000' : '#fff' }}>
                                <FiSearch size={18} />
                            </button>
                        </div>

                        {/* Autocomplete */}
                        <AnimatePresence>
                            {suggestions.length > 0 && (
                                <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                                    className="absolute top-full left-0 right-0 mt-2 rounded-2xl py-2 z-50"
                                    style={{ background: 'var(--bg-card)', border: '1.5px solid var(--border-color)', boxShadow: 'var(--shadow-xl)' }}>
                                    {suggestions.map((s) => (
                                        <button key={s.id} onClick={() => { navigate(`/products/${s.id}`); dispatch(clearSuggestions()); setSearchQuery(''); }}
                                            className="w-full text-left px-5 py-2.5 text-sm font-medium transition-all"
                                            style={{ color: 'var(--text-primary)' }}
                                            onMouseEnter={(e) => { e.target.style.background = hoverBg; e.target.style.color = hoverColor; }}
                                            onMouseLeave={(e) => { e.target.style.background = 'transparent'; e.target.style.color = 'var(--text-primary)'; }}>
                                            <FiSearch size={14} className="inline mr-2" style={{ color: 'var(--text-muted)' }} />
                                            {s.name}
                                        </button>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </form>

                    {/* Right Actions */}
                    <div className="flex items-center gap-1 sm:gap-2">
                        {/* Dark Mode Toggle */}
                        <button onClick={() => dispatch(toggleDarkMode())}
                            className="p-2.5 rounded-xl transition-all"
                            style={{ color: 'var(--text-secondary)' }}
                            onMouseEnter={(e) => { e.currentTarget.style.background = hoverBg; }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}>
                            {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
                        </button>

                        {/* Wishlist */}
                        <Link to="/wishlist" className="p-2.5 rounded-xl transition-all"
                            style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                            onMouseEnter={(e) => { e.currentTarget.style.background = hoverBg; e.currentTarget.style.color = hoverColor; }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)'; }}>
                            <FiHeart size={20} />
                        </Link>

                        {/* Cart */}
                        <Link to="/cart" className="relative p-2.5 rounded-xl transition-all"
                            style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                            onMouseEnter={(e) => { e.currentTarget.style.background = hoverBg; e.currentTarget.style.color = hoverColor; }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)'; }}>
                            <FiShoppingCart size={20} />
                            {cart.totalItems > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full text-[10px] flex items-center justify-center font-bold"
                                    style={{ background: darkMode ? '#ffffff' : 'var(--gradient-warm)', color: darkMode ? '#000000' : '#ffffff' }}>
                                    {cart.totalItems > 9 ? '9+' : cart.totalItems}
                                </span>
                            )}
                        </Link>

                        {/* User Menu */}
                        {isAuthenticated ? (
                            <div className="relative" ref={userMenuRef}>
                                <button onClick={() => setShowUserMenu(!showUserMenu)}
                                    className="flex items-center gap-2 px-3 py-2 rounded-xl transition-all"
                                    style={{ color: 'var(--text-primary)' }}
                                    onMouseEnter={(e) => e.currentTarget.style.background = hoverBg}
                                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                                        style={{ background: darkMode ? '#ffffff' : 'var(--gradient-primary)', color: darkMode ? '#000000' : '#ffffff' }}>
                                        {user?.name?.charAt(0).toUpperCase()}
                                    </div>
                                    <span className="hidden lg:block text-sm font-semibold">{user?.name?.split(' ')[0]}</span>
                                    <FiChevronDown size={14} className="hidden lg:block" />
                                </button>

                                <AnimatePresence>
                                    {showUserMenu && (
                                        <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            className="absolute right-0 top-full mt-2 w-60 rounded-2xl py-2 z-50"
                                            style={{ background: 'var(--bg-card)', border: '1.5px solid var(--border-color)', boxShadow: 'var(--shadow-xl)' }}>
                                            <div className="px-5 py-3" style={{ borderBottom: '1px solid var(--border-color)' }}>
                                                <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{user?.name}</p>
                                                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{user?.email}</p>
                                            </div>
                                            <Link to="/profile" onClick={() => setShowUserMenu(false)}
                                                className="flex items-center gap-3 px-5 py-3 text-sm font-medium transition-all"
                                                style={{ color: 'var(--text-primary)', textDecoration: 'none' }}
                                                onMouseEnter={(e) => { e.currentTarget.style.background = hoverBg; e.currentTarget.style.color = hoverColor; }}
                                                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-primary)'; }}>
                                                <FiUser size={16} /> My Profile
                                            </Link>
                                            <Link to="/orders" onClick={() => setShowUserMenu(false)}
                                                className="flex items-center gap-3 px-5 py-3 text-sm font-medium transition-all"
                                                style={{ color: 'var(--text-primary)', textDecoration: 'none' }}
                                                onMouseEnter={(e) => { e.currentTarget.style.background = hoverBg; e.currentTarget.style.color = hoverColor; }}
                                                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-primary)'; }}>
                                                <FiPackage size={16} /> My Orders
                                            </Link>
                                            {(user?.role === 'admin' || user?.role === 'seller') && (
                                                <Link to={user?.role === 'admin' ? '/admin' : '/seller'} onClick={() => setShowUserMenu(false)}
                                                    className="flex items-center gap-3 px-5 py-3 text-sm font-medium transition-all"
                                                    style={{ color: 'var(--text-primary)', textDecoration: 'none' }}
                                                    onMouseEnter={(e) => { e.currentTarget.style.background = hoverBg; e.currentTarget.style.color = hoverColor; }}
                                                    onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-primary)'; }}>
                                                    <FiSettings size={16} /> Dashboard
                                                </Link>
                                            )}
                                            <div style={{ borderTop: '1px solid var(--border-color)', marginTop: '0.25rem', paddingTop: '0.25rem' }}>
                                                <button onClick={handleLogout}
                                                    className="flex items-center gap-3 px-5 py-3 text-sm font-medium w-full transition-all"
                                                    style={{ color: darkMode ? '#ffffff' : '#ef4444' }}
                                                    onMouseEnter={(e) => e.currentTarget.style.background = darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(239,68,68,0.08)'}
                                                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                                                    <FiLogOut size={16} /> Logout
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ) : (
                            <Link to="/login" className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all"
                                style={{
                                    background: darkMode ? '#ffffff' : 'var(--gradient-primary)',
                                    color: darkMode ? '#000000' : '#ffffff',
                                    textDecoration: 'none',
                                    boxShadow: 'var(--shadow-colored)'
                                }}>
                                <FiUser size={16} /> <span className="hidden sm:inline">Login</span>
                            </Link>
                        )}
                    </div>
                </div>

                {/* Mobile Search */}
                <div className="md:hidden pb-3">
                    <form onSubmit={handleSearch} className="flex rounded-xl overflow-hidden" style={{ border: '2px solid var(--border-color)' }}>
                        <input type="text" placeholder="Search products..." value={searchQuery} onChange={handleSearchInput}
                            className="flex-1 px-4 py-2.5 text-sm outline-none"
                            style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }} />
                        <button type="submit" className="px-4"
                            style={{ background: darkMode ? '#ffffff' : 'var(--gradient-primary)', color: darkMode ? '#000000' : '#fff' }}>
                            <FiSearch size={16} />
                        </button>
                    </form>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        className="lg:hidden overflow-hidden" style={{ background: 'var(--bg-card)', borderTop: '1px solid var(--border-color)' }}>
                        <div className="container py-4 space-y-1">
                            {categories.map((cat) => (
                                <Link key={cat._id} to={`/products?category=${cat._id}`} onClick={() => dispatch(closeMobileMenu())}
                                    className="block px-4 py-3 rounded-xl text-sm font-medium transition-all"
                                    style={{ color: 'var(--text-primary)', textDecoration: 'none' }}
                                    onMouseEnter={(e) => { e.currentTarget.style.background = hoverBg; e.currentTarget.style.color = hoverColor; }}
                                    onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-primary)'; }}>
                                    {cat.name}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
