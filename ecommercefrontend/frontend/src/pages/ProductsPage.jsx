import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FiFilter, FiX, FiChevronDown, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { fetchProducts } from '../features/productSlice';
import { fetchCategories } from '../features/categorySlice';
import ProductCard from '../components/product/ProductCard';

const ProductsPage = () => {
    const dispatch = useDispatch();
    const [searchParams, setSearchParams] = useSearchParams();
    const { products, loading, filteredCount, totalPages, page } = useSelector((s) => s.products);
    const { categories } = useSelector((s) => s.categories);
    const [showFilters, setShowFilters] = useState(false);

    const [filters, setFilters] = useState({
        keyword: searchParams.get('keyword') || '',
        category: searchParams.get('category') || '',
        sort: searchParams.get('sort') || '-createdAt',
        'price[gte]': searchParams.get('price[gte]') || '',
        'price[lte]': searchParams.get('price[lte]') || '',
        'ratings[gte]': searchParams.get('ratings[gte]') || '',
        page: searchParams.get('page') || 1,
    });

    useEffect(() => {
        dispatch(fetchCategories());
    }, [dispatch]);

    useEffect(() => {
        const params = {};
        Object.entries(filters).forEach(([key, value]) => {
            if (value) params[key] = value;
        });
        dispatch(fetchProducts(params));
    }, [dispatch, filters]);

    const updateFilter = (key, value) => {
        setFilters((prev) => ({ ...prev, [key]: value, page: 1 }));
    };

    const clearFilters = () => {
        setFilters({ keyword: '', category: '', sort: '-createdAt', 'price[gte]': '', 'price[lte]': '', 'ratings[gte]': '', page: 1 });
        setSearchParams({});
    };

    const sortOptions = [
        { value: '-createdAt', label: 'Newest First' },
        { value: 'price', label: 'Price: Low to High' },
        { value: '-price', label: 'Price: High to Low' },
        { value: '-ratings', label: 'Top Rated' },
        { value: '-numReviews', label: 'Most Reviewed' },
    ];

    const ratingOptions = [4, 3, 2, 1];

    return (
        <div className="container py-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
                <div>
                    <h1 className="text-3xl font-bold" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>
                        {filters.keyword ? `Results for "${filters.keyword}"` : 'All Products'}
                    </h1>
                    <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{filteredCount} products found</p>
                </div>
                <div className="flex items-center gap-3">
                    <button onClick={() => setShowFilters(!showFilters)}
                        className="md:hidden flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
                        style={{ background: 'var(--gradient-primary)', color: '#fff', boxShadow: 'var(--shadow-colored)' }}>
                        <FiFilter size={16} /> Filters
                    </button>
                    <div className="flex items-center gap-2">
                        <span className="text-sm hidden sm:inline font-medium" style={{ color: 'var(--text-secondary)' }}>Sort by</span>
                        <select value={filters.sort} onChange={(e) => updateFilter('sort', e.target.value)}
                            className="px-4 py-2.5 rounded-xl text-sm font-medium outline-none cursor-pointer transition-all"
                            style={{ border: '1.5px solid var(--border-color)', background: 'var(--bg-card)', color: 'var(--text-primary)' }}>
                            {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                        </select>
                    </div>
                </div>
            </div>

            <div className="flex gap-8">
                {/* Sidebar Filters */}
                <aside className={`${showFilters ? 'fixed inset-0 z-50 bg-black/50' : 'hidden'} md:block md:sticky md:top-24 md:h-[calc(100vh-120px)] md:self-start`}>
                    <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className={`filter-sidebar ${showFilters
                            ? 'w-80 h-full overflow-auto absolute left-0 top-0 shadow-2xl p-6'
                            : 'w-72 h-full overflow-y-auto no-scrollbar rounded-2xl p-6'
                            }`}
                        style={{
                            background: 'var(--bg-card)',
                            border: showFilters ? 'none' : '1.5px solid var(--border-color)',
                            boxShadow: showFilters ? 'var(--shadow-xl)' : 'var(--shadow-sm)',
                        }}>

                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold text-lg" style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>
                                Filters
                            </h3>
                            <div className="flex gap-2 items-center">
                                <button onClick={clearFilters}
                                    className="text-xs uppercase tracking-wider font-bold px-3 py-1.5 rounded-lg transition-all"
                                    style={{ color: '#6366f1', background: 'rgba(99,102,241,0.08)' }}>
                                    Reset
                                </button>
                                {showFilters && (
                                    <button onClick={() => setShowFilters(false)}
                                        className="md:hidden p-1.5 rounded-full shadow-md"
                                        style={{ background: 'var(--bg-card)', color: 'var(--text-primary)' }}>
                                        <FiX size={18} />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Category */}
                        <div className="mb-6">
                            <h4 className="text-xs font-bold mb-3 uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                                Category
                            </h4>
                            <div className="space-y-1.5">
                                <button onClick={() => updateFilter('category', '')}
                                    className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center justify-between"
                                    style={{
                                        background: !filters.category ? 'var(--gradient-primary)' : 'transparent',
                                        color: !filters.category ? '#fff' : 'var(--text-secondary)',
                                        boxShadow: !filters.category ? 'var(--shadow-colored)' : 'none',
                                    }}>
                                    <span>All Categories</span>
                                    {!filters.category && <span className="w-2 h-2 rounded-full bg-white/70"></span>}
                                </button>
                                {categories.map((cat) => (
                                    <button key={cat._id} onClick={() => updateFilter('category', cat._id)}
                                        className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center justify-between"
                                        style={{
                                            background: filters.category === cat._id ? 'var(--gradient-primary)' : 'transparent',
                                            color: filters.category === cat._id ? '#fff' : 'var(--text-secondary)',
                                            boxShadow: filters.category === cat._id ? 'var(--shadow-colored)' : 'none',
                                        }}>
                                        <span>{cat.name}</span>
                                        {filters.category === cat._id && <span className="w-2 h-2 rounded-full bg-white/70"></span>}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Price Range */}
                        <div className="mb-6">
                            <h4 className="text-xs font-bold mb-3 uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                                Price Range
                            </h4>
                            <div className="flex gap-3">
                                <div className="relative w-full">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold" style={{ color: 'var(--text-muted)' }}>₹</span>
                                    <input type="number" placeholder="Min" value={filters['price[gte]']} onChange={(e) => updateFilter('price[gte]', e.target.value)}
                                        className="w-full pl-7 pr-3 py-2.5 rounded-xl text-sm outline-none transition-all"
                                        style={{ border: '1.5px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
                                </div>
                                <div className="relative w-full">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold" style={{ color: 'var(--text-muted)' }}>₹</span>
                                    <input type="number" placeholder="Max" value={filters['price[lte]']} onChange={(e) => updateFilter('price[lte]', e.target.value)}
                                        className="w-full pl-7 pr-3 py-2.5 rounded-xl text-sm outline-none transition-all"
                                        style={{ border: '1.5px solid var(--border-color)', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
                                </div>
                            </div>
                        </div>

                        {/* Rating */}
                        <div className="mb-4">
                            <h4 className="text-xs font-bold mb-3 uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                                Customer Rating
                            </h4>
                            <div className="space-y-1.5">
                                <button onClick={() => updateFilter('ratings[gte]', '')}
                                    className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all"
                                    style={{
                                        background: !filters['ratings[gte]'] ? 'rgba(99,102,241,0.08)' : 'transparent',
                                        color: !filters['ratings[gte]'] ? '#6366f1' : 'var(--text-secondary)',
                                    }}>
                                    Any Rating
                                </button>
                                {ratingOptions.map((r) => (
                                    <button key={r} onClick={() => updateFilter('ratings[gte]', r)}
                                        className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center justify-between"
                                        style={{
                                            background: Number(filters['ratings[gte]']) === r ? 'var(--gradient-primary)' : 'transparent',
                                            color: Number(filters['ratings[gte]']) === r ? '#fff' : 'var(--text-secondary)',
                                            boxShadow: Number(filters['ratings[gte]']) === r ? 'var(--shadow-colored)' : 'none',
                                        }}>
                                        <div className="flex items-center gap-1">
                                            {[...Array(5)].map((_, i) => (
                                                <span key={i} className={`text-sm ${i < r
                                                    ? (Number(filters['ratings[gte]']) === r ? 'text-yellow-300' : 'text-yellow-500')
                                                    : (Number(filters['ratings[gte]']) === r ? 'text-white/30' : 'text-gray-300')
                                                    }`}>★</span>
                                            ))}
                                        </div>
                                        <span className="text-xs font-medium opacity-80">& Up</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </aside>

                {/* Products Grid */}
                <div className="flex-1 min-w-0">
                    {loading ? (
                        <div className="product-grid">
                            {[...Array(8)].map((_, i) => (
                                <div key={i} className="rounded-2xl overflow-hidden" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
                                    <div className="skeleton" style={{ height: '220px' }}></div>
                                    <div className="p-4 space-y-3">
                                        <div className="skeleton" style={{ height: '14px', width: '50%' }}></div>
                                        <div className="skeleton" style={{ height: '16px', width: '85%' }}></div>
                                        <div className="skeleton" style={{ height: '20px', width: '40%' }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : products.length > 0 ? (
                        <>
                            <div className="product-grid">
                                {products.map((p) => (
                                    <motion.div key={p._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                                        <ProductCard product={p} />
                                    </motion.div>
                                ))}
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="flex items-center justify-center gap-2 mt-10">
                                    <button
                                        onClick={() => page > 1 && setFilters((prev) => ({ ...prev, page: page - 1 }))}
                                        disabled={page <= 1}
                                        className="w-10 h-10 rounded-xl flex items-center justify-center transition-all"
                                        style={{
                                            background: 'var(--bg-card)',
                                            color: page <= 1 ? 'var(--text-muted)' : 'var(--text-primary)',
                                            border: '1.5px solid var(--border-color)',
                                            opacity: page <= 1 ? 0.5 : 1,
                                            cursor: page <= 1 ? 'not-allowed' : 'pointer',
                                        }}>
                                        <FiChevronLeft size={18} />
                                    </button>
                                    {[...Array(totalPages)].map((_, i) => (
                                        <button key={i} onClick={() => setFilters((prev) => ({ ...prev, page: i + 1 }))}
                                            className="w-10 h-10 rounded-xl text-sm font-semibold transition-all"
                                            style={{
                                                background: page === i + 1 ? 'var(--gradient-primary)' : 'var(--bg-card)',
                                                color: page === i + 1 ? '#fff' : 'var(--text-secondary)',
                                                border: page === i + 1 ? 'none' : '1.5px solid var(--border-color)',
                                                boxShadow: page === i + 1 ? 'var(--shadow-colored)' : 'none',
                                            }}>
                                            {i + 1}
                                        </button>
                                    ))}
                                    <button
                                        onClick={() => page < totalPages && setFilters((prev) => ({ ...prev, page: page + 1 }))}
                                        disabled={page >= totalPages}
                                        className="w-10 h-10 rounded-xl flex items-center justify-center transition-all"
                                        style={{
                                            background: 'var(--bg-card)',
                                            color: page >= totalPages ? 'var(--text-muted)' : 'var(--text-primary)',
                                            border: '1.5px solid var(--border-color)',
                                            opacity: page >= totalPages ? 0.5 : 1,
                                            cursor: page >= totalPages ? 'not-allowed' : 'pointer',
                                        }}>
                                        <FiChevronRight size={18} />
                                    </button>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="text-center py-24">
                            <p className="text-6xl mb-5">🔍</p>
                            <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>No products found</h3>
                            <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>Try adjusting your search or filter criteria</p>
                            <button onClick={clearFilters}
                                className="px-8 py-3 rounded-xl text-sm font-bold text-white transition-all"
                                style={{ background: 'var(--gradient-primary)', boxShadow: 'var(--shadow-colored)' }}>
                                Clear Filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductsPage;
