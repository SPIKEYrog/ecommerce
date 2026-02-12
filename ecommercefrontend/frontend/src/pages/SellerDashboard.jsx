import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPackage, FiShoppingCart, FiDollarSign, FiPlus, FiX, FiUploadCloud, FiTrash2, FiEdit2, FiImage, FiStar, FiTrendingUp } from 'react-icons/fi';
import api from '../services/api';
import toast from 'react-hot-toast';

const SellerDashboard = () => {
    const [stats, setStats] = useState(null);
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [previewImages, setPreviewImages] = useState([]);
    const [dragActive, setDragActive] = useState(false);

    const emptyForm = { name: '', description: '', price: '', discountPrice: '', category: '', stock: '', brand: '', highlights: '', tags: '', isFeatured: false };
    const [form, setForm] = useState(emptyForm);
    const [files, setFiles] = useState([]);

    const fetchData = useCallback(async () => {
        try {
            const [statsRes, productsRes, catsRes] = await Promise.all([
                api.get('/admin/seller-stats').catch(() => ({ data: { stats: {} } })),
                api.get('/products/seller/me').catch(() => ({ data: { products: [] } })),
                api.get('/categories').catch(() => ({ data: { categories: [] } })),
            ]);
            setStats(statsRes.data.stats);
            setProducts(productsRes.data.products || []);
            setCategories(catsRes.data.categories || []);
        } catch (e) { /* ignore */ }
        setLoading(false);
    }, []);

    useEffect(() => { fetchData(); }, [fetchData]);

    const handleFiles = (newFiles) => {
        const validFiles = Array.from(newFiles).filter(f => f.type.startsWith('image/'));
        if (validFiles.length + files.length > 5) return toast.error('Maximum 5 images allowed');
        setFiles(prev => [...prev, ...validFiles]);
        validFiles.forEach(f => {
            const reader = new FileReader();
            reader.onload = (e) => setPreviewImages(prev => [...prev, e.target.result]);
            reader.readAsDataURL(f);
        });
    };

    const removeImage = (index) => {
        setFiles(prev => prev.filter((_, i) => i !== index));
        setPreviewImages(prev => prev.filter((_, i) => i !== index));
    };

    const openCreate = () => {
        setEditingProduct(null);
        setForm(emptyForm);
        setFiles([]);
        setPreviewImages([]);
        setShowModal(true);
    };

    const openEdit = (product) => {
        setEditingProduct(product);
        setForm({
            name: product.name, description: product.description || '',
            price: product.price, discountPrice: product.discountPrice || '',
            category: product.category?._id || product.category || '',
            stock: product.stock, brand: product.brand || '',
            highlights: (product.highlights || []).join(', '),
            tags: (product.tags || []).join(', '),
            isFeatured: product.isFeatured || false,
        });
        setFiles([]);
        setPreviewImages((product.images || []).map(img => img.url));
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setUploading(true);

        try {
            const formData = new FormData();
            formData.append('name', form.name);
            formData.append('description', form.description);
            formData.append('price', form.price);
            if (form.discountPrice) formData.append('discountPrice', form.discountPrice);
            formData.append('category', form.category);
            formData.append('stock', form.stock);
            formData.append('brand', form.brand);
            formData.append('isFeatured', form.isFeatured);
            if (form.highlights) formData.append('highlights', JSON.stringify(form.highlights.split(',').map(h => h.trim()).filter(Boolean)));
            if (form.tags) formData.append('tags', JSON.stringify(form.tags.split(',').map(t => t.trim()).filter(Boolean)));
            files.forEach(f => formData.append('images', f));

            if (editingProduct) {
                await api.put(`/products/${editingProduct._id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
                toast.success('Product updated!');
            } else {
                await api.post('/products', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
                toast.success('Product created!');
            }
            setShowModal(false);
            fetchData();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Something went wrong');
        }
        setUploading(false);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this product?')) return;
        try {
            await api.delete(`/products/${id}`);
            toast.success('Product deleted');
            fetchData();
        } catch (err) {
            toast.error('Failed to delete');
        }
    };

    const statCards = [
        { icon: FiPackage, label: 'My Products', value: stats?.totalProducts || products.length || 0, color: '#6366f1', bg: '#e0e7ff' },
        { icon: FiShoppingCart, label: 'Orders', value: stats?.totalOrders || 0, color: '#f59e0b', bg: '#fef3c7' },
        { icon: FiDollarSign, label: 'Earnings', value: `₹${(stats?.totalEarnings || 0).toLocaleString()}`, color: '#10b981', bg: '#d1fae5' },
        { icon: FiTrendingUp, label: 'Avg Rating', value: stats?.avgRating?.toFixed(1) || '4.5', color: '#ec4899', bg: '#fce7f3' },
    ];

    if (loading) return (
        <div className="container py-8">
            <div className="grid sm:grid-cols-4 gap-4 mb-8">
                {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-28 rounded-2xl" />)}
            </div>
            <div className="skeleton h-96 rounded-2xl" />
        </div>
    );

    return (
        <div className="container py-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-extrabold" style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>Seller Dashboard</h1>
                    <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Manage your products and track performance</p>
                </div>
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={openCreate}
                    className="flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold text-white btn-primary">
                    <span><FiPlus size={18} /></span><span>Add Product</span>
                </motion.button>
            </div>

            {/* Stats Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {statCards.map((card, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                        className="rounded-2xl p-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
                        <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-3" style={{ background: card.bg, color: card.color }}>
                            <card.icon size={22} />
                        </div>
                        <p className="text-2xl font-extrabold" style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>{card.value}</p>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{card.label}</p>
                    </motion.div>
                ))}
            </div>

            {/* Products Table */}
            <div className="rounded-2xl overflow-hidden" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
                <div className="px-6 py-4 flex items-center justify-between" style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <h2 className="text-lg font-bold" style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>My Products ({products.length})</h2>
                </div>

                {products.length === 0 ? (
                    <div className="p-12 text-center">
                        <FiPackage size={48} style={{ color: 'var(--text-muted)', margin: '0 auto 12px' }} />
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No products yet. Click "Add Product" to start selling!</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr style={{ background: 'var(--bg-secondary)' }}>
                                    {['Product', 'Price', 'Stock', 'Rating', 'Actions'].map(h => (
                                        <th key={h} className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {products.map((p, i) => (
                                    <motion.tr key={p._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                                        style={{ borderBottom: '1px solid var(--border-color)' }}>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <img src={p.images?.[0]?.url || ''} alt="" className="w-12 h-12 rounded-xl object-cover" style={{ background: 'var(--bg-secondary)' }} />
                                                <div>
                                                    <p className="font-semibold truncate" style={{ color: 'var(--text-primary)', maxWidth: '200px' }}>{p.name}</p>
                                                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{p.brand}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="font-bold" style={{ color: 'var(--text-primary)' }}>₹{p.price?.toLocaleString()}</span>
                                            {p.discountPrice > 0 && <span className="text-xs ml-1 line-through" style={{ color: 'var(--text-muted)' }}>₹{p.discountPrice?.toLocaleString()}</span>}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`badge ${p.stock > 10 ? 'badge-success' : p.stock > 0 ? 'badge-warning' : 'badge-danger'}`}>
                                                {p.stock > 0 ? `${p.stock} in stock` : 'Out of stock'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-1">
                                                <FiStar size={14} className="star-filled" />
                                                <span style={{ color: 'var(--text-primary)' }}>{p.ratings?.toFixed(1) || '0.0'}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <button onClick={() => openEdit(p)} className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors" style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary)' }}>
                                                    <FiEdit2 size={14} />
                                                </button>
                                                <button onClick={() => handleDelete(p._id)} className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors" style={{ background: '#fee2e2', color: '#ef4444' }}>
                                                    <FiTrash2 size={14} />
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* ── Add/Edit Product Modal ── */}
            <AnimatePresence>
                {showModal && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
                        onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
                        <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl p-6" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', boxShadow: '0 25px 50px rgba(0,0,0,0.25)' }}>

                            {/* Modal Header */}
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-extrabold" style={{ fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>
                                    {editingProduct ? 'Edit Product' : 'Add New Product'}
                                </h2>
                                <button onClick={() => setShowModal(false)} className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'var(--bg-secondary)', color: 'var(--text-muted)' }}>
                                    <FiX size={18} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                {/* Image Upload Area */}
                                <div>
                                    <label className="text-xs font-semibold uppercase tracking-wider mb-2 block" style={{ color: 'var(--text-muted)' }}>Product Images (max 5)</label>
                                    <div className={`drop-zone p-6 text-center ${dragActive ? 'active' : ''}`}
                                        onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                                        onDragLeave={() => setDragActive(false)}
                                        onDrop={(e) => { e.preventDefault(); setDragActive(false); handleFiles(e.dataTransfer.files); }}
                                        onClick={() => document.getElementById('file-input').click()}>
                                        <FiUploadCloud size={32} style={{ color: 'var(--color-primary)', margin: '0 auto 8px' }} />
                                        <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>Drop images here or click to browse</p>
                                        <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>JPEG, PNG, WebP · Max 5MB each</p>
                                        <input id="file-input" type="file" accept="image/*" multiple className="hidden" onChange={(e) => handleFiles(e.target.files)} />
                                    </div>

                                    {previewImages.length > 0 && (
                                        <div className="flex gap-2 mt-3 flex-wrap">
                                            {previewImages.map((src, i) => (
                                                <div key={i} className="relative group">
                                                    <img src={src} alt="" className="w-20 h-20 rounded-xl object-cover" style={{ border: '2px solid var(--border-color)' }} />
                                                    <button type="button" onClick={() => removeImage(i)}
                                                        className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                                                        style={{ background: '#ef4444' }}>
                                                        <FiX size={12} />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Product Name */}
                                <div>
                                    <label className="text-xs font-semibold uppercase tracking-wider mb-1.5 block" style={{ color: 'var(--text-muted)' }}>Product Name *</label>
                                    <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                                        placeholder="e.g. Apple iPhone 15 Pro Max" className="w-full px-4 py-3 rounded-xl text-sm outline-none input-premium" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
                                </div>

                                {/* Description */}
                                <div>
                                    <label className="text-xs font-semibold uppercase tracking-wider mb-1.5 block" style={{ color: 'var(--text-muted)' }}>Description</label>
                                    <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                                        placeholder="Describe your product..." className="w-full px-4 py-3 rounded-xl text-sm outline-none input-premium resize-none" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
                                </div>

                                {/* Price & Discount */}
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="text-xs font-semibold uppercase tracking-wider mb-1.5 block" style={{ color: 'var(--text-muted)' }}>Price (₹) *</label>
                                        <input type="number" required min="1" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })}
                                            placeholder="1999" className="w-full px-4 py-3 rounded-xl text-sm outline-none input-premium" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold uppercase tracking-wider mb-1.5 block" style={{ color: 'var(--text-muted)' }}>Discount Price (₹)</label>
                                        <input type="number" min="0" value={form.discountPrice} onChange={(e) => setForm({ ...form, discountPrice: e.target.value })}
                                            placeholder="1499" className="w-full px-4 py-3 rounded-xl text-sm outline-none input-premium" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
                                    </div>
                                </div>

                                {/* Category & Stock */}
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="text-xs font-semibold uppercase tracking-wider mb-1.5 block" style={{ color: 'var(--text-muted)' }}>Category *</label>
                                        <select required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                                            className="w-full px-4 py-3 rounded-xl text-sm outline-none input-premium" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                                            <option value="">Select category</option>
                                            {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold uppercase tracking-wider mb-1.5 block" style={{ color: 'var(--text-muted)' }}>Stock *</label>
                                        <input type="number" required min="0" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })}
                                            placeholder="50" className="w-full px-4 py-3 rounded-xl text-sm outline-none input-premium" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
                                    </div>
                                </div>

                                {/* Brand */}
                                <div>
                                    <label className="text-xs font-semibold uppercase tracking-wider mb-1.5 block" style={{ color: 'var(--text-muted)' }}>Brand</label>
                                    <input type="text" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })}
                                        placeholder="e.g. Apple" className="w-full px-4 py-3 rounded-xl text-sm outline-none input-premium" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
                                </div>

                                {/* Highlights & Tags */}
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="text-xs font-semibold uppercase tracking-wider mb-1.5 block" style={{ color: 'var(--text-muted)' }}>Highlights</label>
                                        <input type="text" value={form.highlights} onChange={(e) => setForm({ ...form, highlights: e.target.value })}
                                            placeholder="Feature 1, Feature 2" className="w-full px-4 py-3 rounded-xl text-sm outline-none input-premium" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold uppercase tracking-wider mb-1.5 block" style={{ color: 'var(--text-muted)' }}>Tags</label>
                                        <input type="text" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })}
                                            placeholder="phone, apple, premium" className="w-full px-4 py-3 rounded-xl text-sm outline-none input-premium" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }} />
                                    </div>
                                </div>

                                {/* Featured Toggle */}
                                <label className="flex items-center gap-3 cursor-pointer select-none">
                                    <div className="relative">
                                        <input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} className="sr-only peer" />
                                        <div className="w-11 h-6 rounded-full peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all" style={{ background: form.isFeatured ? '#6366f1' : 'var(--border-color)' }} />
                                    </div>
                                    <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>Featured Product</span>
                                </label>

                                {/* Submit */}
                                <div className="flex gap-3 pt-2">
                                    <button type="button" onClick={() => setShowModal(false)}
                                        className="flex-1 py-3 rounded-xl text-sm font-bold transition-all" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}>
                                        Cancel
                                    </button>
                                    <motion.button type="submit" disabled={uploading} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                                        className="flex-1 py-3 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 disabled:opacity-50 btn-primary">
                                        <span>{uploading ? 'Uploading...' : editingProduct ? 'Update Product' : 'Create Product'}</span>
                                    </motion.button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default SellerDashboard;
