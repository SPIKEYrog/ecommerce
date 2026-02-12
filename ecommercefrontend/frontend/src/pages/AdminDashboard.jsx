import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiPackage, FiShoppingCart, FiDollarSign, FiTrendingUp } from 'react-icons/fi';
import api from '../services/api';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/admin/dashboard')
            .then(({ data }) => { setStats(data.stats); setLoading(false); })
            .catch(() => setLoading(false));
    }, []);

    const statCards = stats ? [
        { icon: FiUsers, label: 'Total Users', value: stats.totalUsers, color: '#6366f1', bg: '#e0e7ff' },
        { icon: FiPackage, label: 'Total Products', value: stats.totalProducts, color: '#10b981', bg: '#d1fae5' },
        { icon: FiShoppingCart, label: 'Total Orders', value: stats.totalOrders, color: '#f59e0b', bg: '#fef3c7' },
        { icon: FiDollarSign, label: 'Revenue', value: `₹${(stats.totalRevenue || 0).toLocaleString()}`, color: '#ec4899', bg: '#fce7f3' },
    ] : [];

    if (loading) {
        return (
            <div className="container py-8">
                <h1 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>Admin Dashboard</h1>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map(i => <div key={i} className="skeleton" style={{ height: '120px', borderRadius: '16px' }}></div>)}
                </div>
            </div>
        );
    }

    return (
        <div className="container py-8">
            <h1 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>Admin Dashboard</h1>

            {/* Stats */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {statCards.map((card, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                        className="rounded-xl p-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
                        <div className="flex items-center justify-between mb-3">
                            <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: card.bg, color: card.color }}><card.icon size={22} /></div>
                            <FiTrendingUp size={16} style={{ color: '#10b981' }} />
                        </div>
                        <p className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{card.value}</p>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{card.label}</p>
                    </motion.div>
                ))}
            </div>

            {/* Recent Orders */}
            {stats?.recentOrders?.length > 0 && (
                <div className="rounded-xl p-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
                    <h3 className="text-lg font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Recent Orders</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                                    {['Order ID', 'Customer', 'Amount', 'Status', 'Date'].map(h => (
                                        <th key={h} className="text-left py-3 px-4 font-medium" style={{ color: 'var(--text-muted)' }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {stats.recentOrders.map((order) => (
                                    <tr key={order._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                        <td className="py-3 px-4 font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>#{order._id.slice(-8).toUpperCase()}</td>
                                        <td className="py-3 px-4" style={{ color: 'var(--text-primary)' }}>{order.user?.name || 'N/A'}</td>
                                        <td className="py-3 px-4 font-semibold" style={{ color: 'var(--text-primary)' }}>₹{order.totalPrice.toLocaleString()}</td>
                                        <td className="py-3 px-4">
                                            <span className="px-2 py-1 rounded-full text-xs font-semibold capitalize"
                                                style={{ background: order.orderStatus === 'delivered' ? '#d1fae5' : '#fef3c7', color: order.orderStatus === 'delivered' ? '#065f46' : '#92400e' }}>
                                                {order.orderStatus}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4" style={{ color: 'var(--text-muted)' }}>{new Date(order.createdAt).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
