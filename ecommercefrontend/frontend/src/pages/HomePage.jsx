import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiTruck, FiShield, FiCreditCard, FiHeadphones, FiChevronRight } from 'react-icons/fi';
import { fetchFeaturedProducts, fetchDealProducts, fetchTopRated } from '../features/productSlice';
import { fetchCategories } from '../features/categorySlice';
import ProductCard from '../components/product/ProductCard';

const banners = [
    { id: 1, title: 'New Season Arrivals', subtitle: 'Discover the latest trends in electronics & fashion', cta: 'Shop Now' },
    { id: 2, title: 'Mega Sale: Up to 70% Off', subtitle: 'Limited time deals on premium brands', cta: 'Grab Deals' },
    { id: 3, title: 'Premium Collection', subtitle: 'Curated selection of top-rated products', cta: 'Explore' },
];

const features = [
    { icon: FiTruck, title: 'Free Shipping', desc: 'On orders above ₹500' },
    { icon: FiShield, title: 'Secure Payment', desc: '100% protected' },
    { icon: FiCreditCard, title: 'Easy Returns', desc: '7-day return policy' },
    { icon: FiHeadphones, title: '24/7 Support', desc: 'Dedicated support' },
];

const HomePage = () => {
    const dispatch = useDispatch();
    const { featuredProducts, dealProducts, topRatedProducts } = useSelector((s) => s.products);
    const { categories } = useSelector((s) => s.categories);
    const { darkMode } = useSelector((s) => s.ui);

    const accentColor = darkMode ? '#ffffff' : '#6366f1';
    const accentBg = darkMode ? '#ffffff' : 'var(--gradient-primary)';
    const accentText = darkMode ? '#000000' : '#ffffff';

    useEffect(() => {
        dispatch(fetchFeaturedProducts());
        dispatch(fetchDealProducts());
        dispatch(fetchTopRated());
        dispatch(fetchCategories());
    }, [dispatch]);

    return (
        <div>
            {/* Hero Banner */}
            <section className="relative overflow-hidden" style={{ background: 'var(--gradient-hero)', minHeight: '440px' }}>
                <div className="container flex items-center justify-between py-16 md:py-24 relative z-10">
                    <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="max-w-xl">
                        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-5"
                            style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', backdropFilter: 'blur(10px)' }}>
                            ✨ New Collection 2026
                        </span>
                        <h1 className="text-4xl md:text-6xl font-extrabold mb-5 leading-tight text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                            {banners[0].title}
                        </h1>
                        <p className="text-lg mb-8" style={{ color: 'rgba(255,255,255,0.85)' }}>{banners[0].subtitle}</p>
                        <Link to="/products"
                            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-bold transition-all hover:scale-105"
                            style={{ background: '#fff', color: darkMode ? '#000' : '#6366f1', textDecoration: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.15)' }}>
                            {banners[0].cta} <FiArrowRight />
                        </Link>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }}
                        className="hidden lg:block">
                        <div className="w-80 h-80 rounded-full animate-float"
                            style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.15)' }}></div>
                    </motion.div>
                </div>
                <div className="absolute top-10 right-10 w-40 h-40 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}></div>
                <div className="absolute bottom-10 left-10 w-60 h-60 rounded-full" style={{ background: 'rgba(255,255,255,0.04)' }}></div>
                <div className="absolute top-1/2 right-1/4 w-20 h-20 rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }}></div>
            </section>

            {/* Features Bar */}
            <section className="py-6" style={{ background: 'var(--bg-primary)', borderBottom: '1px solid var(--border-color)' }}>
                <div className="container grid grid-cols-2 md:grid-cols-4 gap-4">
                    {features.map((f, i) => (
                        <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                            className="flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all"
                            style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                            <div className="w-11 h-11 rounded-xl flex items-center justify-center"
                                style={{ background: accentBg, color: accentText, boxShadow: 'var(--shadow-colored)' }}>
                                <f.icon size={20} />
                            </div>
                            <div>
                                <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{f.title}</p>
                                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{f.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Category Showcase */}
            {categories.length > 0 && (
                <section className="py-12">
                    <div className="container">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>Shop by Category</h2>
                            <Link to="/products" className="flex items-center gap-1 text-sm font-bold transition-all"
                                style={{ color: accentColor, textDecoration: 'none' }}>
                                View All <FiChevronRight size={16} />
                            </Link>
                        </div>
                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
                            {categories.slice(0, 8).map((cat, i) => (
                                <motion.div key={cat._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                                    <Link to={`/products?category=${cat._id}`}
                                        className="flex flex-col items-center gap-3 px-3 py-5 rounded-2xl text-center transition-all"
                                        style={{ background: 'var(--bg-card)', border: '1.5px solid var(--border-color)', textDecoration: 'none', boxShadow: 'var(--shadow-sm)' }}
                                        onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg), var(--shadow-glow)'; e.currentTarget.style.borderColor = darkMode ? 'rgba(255,255,255,0.15)' : 'rgba(99,102,241,0.2)'; }}
                                        onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; e.currentTarget.style.borderColor = 'var(--border-color)'; }}>
                                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold"
                                            style={{ background: accentBg, color: accentText, boxShadow: 'var(--shadow-colored)' }}>
                                            {cat.name.charAt(0)}
                                        </div>
                                        <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>{cat.name}</span>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Deal of the Day */}
            {dealProducts.length > 0 && (
                <section className="py-12" style={{ background: 'var(--bg-primary)' }}>
                    <div className="container">
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-3">
                                <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>🔥 Deal of the Day</h2>
                                <span className="px-3 py-1 rounded-full text-xs font-bold"
                                    style={{ background: darkMode ? '#ffffff' : 'var(--gradient-warm)', color: darkMode ? '#000000' : '#ffffff' }}>HOT</span>
                            </div>
                            <Link to="/products?sort=discountPrice" className="flex items-center gap-1 text-sm font-bold"
                                style={{ color: accentColor, textDecoration: 'none' }}>
                                View All <FiChevronRight size={16} />
                            </Link>
                        </div>
                        <div className="product-grid">
                            {dealProducts.slice(0, 4).map((p) => (
                                <ProductCard key={p._id} product={p} />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Featured Products */}
            {featuredProducts.length > 0 && (
                <section className="py-12">
                    <div className="container">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>⭐ Featured Products</h2>
                            <Link to="/products?isFeatured=true" className="flex items-center gap-1 text-sm font-bold"
                                style={{ color: accentColor, textDecoration: 'none' }}>
                                View All <FiChevronRight size={16} />
                            </Link>
                        </div>
                        <div className="product-grid">
                            {featuredProducts.slice(0, 8).map((p) => (
                                <ProductCard key={p._id} product={p} />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Top Rated */}
            {topRatedProducts.length > 0 && (
                <section className="py-12" style={{ background: 'var(--bg-primary)' }}>
                    <div className="container">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>🏆 Top Rated</h2>
                            <Link to="/products?sort=-ratings" className="flex items-center gap-1 text-sm font-bold"
                                style={{ color: accentColor, textDecoration: 'none' }}>
                                View All <FiChevronRight size={16} />
                            </Link>
                        </div>
                        <div className="product-grid">
                            {topRatedProducts.slice(0, 4).map((p) => (
                                <ProductCard key={p._id} product={p} />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* CTA Banner */}
            <section className="py-20" style={{ background: 'var(--gradient-dark)' }}>
                <div className="container text-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-5" style={{ fontFamily: 'var(--font-heading)' }}>Become a Seller</h2>
                        <p className="text-white/70 mb-10 max-w-xl mx-auto text-lg">Join thousands of sellers and reach millions of customers. Start selling today and grow your business.</p>
                        <Link to="/register"
                            className="inline-flex items-center gap-2 px-10 py-4 rounded-xl text-sm font-bold transition-all hover:scale-105"
                            style={{ background: '#fff', color: darkMode ? '#000' : '#6366f1', textDecoration: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }}>
                            Start Selling <FiArrowRight />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
