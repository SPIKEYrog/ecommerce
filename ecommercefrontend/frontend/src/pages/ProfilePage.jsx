import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiPhone, FiShield } from 'react-icons/fi';

const ProfilePage = () => {
    const { user } = useSelector((s) => s.auth);

    return (
        <div className="container py-8 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>My Profile</h1>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl p-6" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
                <div className="flex items-center gap-4 mb-6 pb-6" style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-bold text-white shadow-lg"
                        style={{ background: 'var(--gradient-dark)' }}>
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{user?.name}</h2>
                        <span className="badge badge-primary capitalize" style={{ background: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)' }}>{user?.role}</span>
                    </div>
                </div>
                <div className="space-y-4">
                    {[
                        { icon: FiUser, label: 'Name', value: user?.name },
                        { icon: FiMail, label: 'Email', value: user?.email },
                        { icon: FiPhone, label: 'Phone', value: user?.phone || 'Not set' },
                        { icon: FiShield, label: 'Role', value: user?.role },
                    ].map((item) => (
                        <div key={item.label} className="flex items-center gap-4 p-4 rounded-xl transition-all hover:bg-gray-50 dark:hover:bg-white/5" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                            <div className="p-2 rounded-lg bg-white dark:bg-zinc-800 shadow-sm">
                                <item.icon size={18} style={{ color: 'var(--text-primary)' }} />
                            </div>
                            <div>
                                <p className="text-xs font-medium uppercase tracking-wider opacity-60" style={{ color: 'var(--text-primary)' }}>{item.label}</p>
                                <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{item.value}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
};

export default ProfilePage;
