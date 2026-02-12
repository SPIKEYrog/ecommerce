import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiPackage, FiClock, FiCheck, FiTruck, FiX } from 'react-icons/fi';
import { fetchMyOrders } from '../features/orderSlice';

const statusColors = {
    processing: { bg: '#fef3c7', color: '#92400e', icon: FiClock },
    confirmed: { bg: '#dbeafe', color: '#1e40af', icon: FiCheck },
    shipped: { bg: '#e0e7ff', color: '#4338ca', icon: FiTruck },
    delivered: { bg: '#d1fae5', color: '#065f46', icon: FiCheck },
    cancelled: { bg: '#fee2e2', color: '#991b1b', icon: FiX },
};

const OrdersPage = () => {
    const dispatch = useDispatch();
    const { orders, loading } = useSelector((s) => s.orders);

    useEffect(() => { dispatch(fetchMyOrders()); }, [dispatch]);

    if (loading) {
        return (
            <div className="container py-8">
                <h1 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>My Orders</h1>
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => <div key={i} className="skeleton" style={{ height: '120px', borderRadius: '16px' }}></div>)}
                </div>
            </div>
        );
    }

    return (
        <div className="container py-8">
            <h1 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>My Orders</h1>

            {orders.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-6xl mb-4">📦</p>
                    <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>No orders yet</h3>
                    <Link to="/products" className="inline-flex items-center gap-2 mt-4 px-6 py-3 rounded-xl text-sm font-bold text-white" style={{ background: '#6366f1', textDecoration: 'none' }}>
                        Start Shopping
                    </Link>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.map((order, i) => {
                        const status = statusColors[order.orderStatus] || statusColors.processing;
                        const StatusIcon = status.icon;
                        return (
                            <motion.div key={order._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                                className="rounded-xl p-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
                                <div className="flex items-start justify-between flex-wrap gap-3 mb-3">
                                    <div>
                                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Order #{order._id.slice(-8).toUpperCase()}</p>
                                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                                    </div>
                                    <div className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold" style={{ background: status.bg, color: status.color }}>
                                        <StatusIcon size={12} /> {order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 mb-3">
                                    {order.orderItems.slice(0, 3).map((item, j) => (
                                        <img key={j} src={item.image || 'https://placehold.co/50/e2e8f0/64748b?text=Item'} alt={item.name}
                                            className="w-12 h-12 rounded-lg object-cover" />
                                    ))}
                                    {order.orderItems.length > 3 && (
                                        <span className="text-xs px-2 py-1 rounded-lg" style={{ background: 'var(--bg-secondary)', color: 'var(--text-muted)' }}>
                                            +{order.orderItems.length - 3} more
                                        </span>
                                    )}
                                </div>
                                <div className="flex items-center justify-between">
                                    <p className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>₹{order.totalPrice.toLocaleString()}</p>
                                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{order.orderItems.length} item{order.orderItems.length > 1 ? 's' : ''}</span>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default OrdersPage;
