import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FiMail, FiPhone, FiMapPin, FiGithub, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi';

const Footer = () => {
    const { darkMode } = useSelector((s) => s.ui);
    const accentColor = darkMode ? '#ffffff' : '#6366f1';
    const accentBg = darkMode ? '#ffffff' : 'var(--gradient-primary)';
    const accentText = darkMode ? '#000000' : '#ffffff';

    return (
        <footer style={{ background: 'var(--bg-primary)', borderTop: '1px solid var(--border-color)' }}>
            {/* Newsletter */}
            <div style={{ background: 'var(--gradient-dark)' }} className="py-10">
                <div className="container flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-white">
                        <h3 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>Subscribe to our Newsletter</h3>
                        <p className="text-sm opacity-80 mt-1">Get exclusive offers, deals & product updates</p>
                    </div>
                    <div className="flex w-full md:w-auto">
                        <input type="email" placeholder="Enter your email"
                            className="px-5 py-3.5 rounded-l-xl text-sm outline-none w-full md:w-80"
                            style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)' }} />
                        <button className="px-8 py-3.5 rounded-r-xl text-sm font-bold transition-all hover:scale-105"
                            style={{ background: '#fff', color: darkMode ? '#000' : '#6366f1' }}>
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>

            {/* Links */}
            <div className="container py-14">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
                    <div>
                        <div className="flex items-center gap-2.5 mb-5">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm"
                                style={{ background: accentBg, color: accentText, boxShadow: 'var(--shadow-colored)' }}>E</div>
                            <span className="text-lg font-bold" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>eKart</span>
                        </div>
                        <p className="text-sm mb-5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>Your one-stop shop for everything you need. Quality products, unbeatable prices.</p>
                        <div className="flex gap-3">
                            {[FiTwitter, FiInstagram, FiLinkedin, FiGithub].map((Icon, i) => (
                                <a key={i} href="#"
                                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all"
                                    style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)', border: '1px solid var(--border-color)' }}
                                    onMouseEnter={(e) => { e.currentTarget.style.background = accentBg; e.currentTarget.style.color = accentText; e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                                    onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--bg-secondary)'; e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.borderColor = 'var(--border-color)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
                                    <Icon size={17} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold mb-5" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>Quick Links</h4>
                        {['About Us', 'Contact Us', 'FAQs', 'Terms & Conditions', 'Privacy Policy'].map((link) => (
                            <Link key={link} to="/"
                                className="block text-sm mb-2.5 transition-all font-medium"
                                style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                                onMouseEnter={(e) => { e.target.style.color = accentColor; e.target.style.paddingLeft = '4px'; }}
                                onMouseLeave={(e) => { e.target.style.color = 'var(--text-secondary)'; e.target.style.paddingLeft = '0'; }}>
                                {link}
                            </Link>
                        ))}
                    </div>

                    <div>
                        <h4 className="font-bold mb-5" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>Categories</h4>
                        {['Electronics', 'Fashion', 'Home & Kitchen', 'Books', 'Sports'].map((cat) => (
                            <Link key={cat} to="/products"
                                className="block text-sm mb-2.5 transition-all font-medium"
                                style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                                onMouseEnter={(e) => { e.target.style.color = accentColor; e.target.style.paddingLeft = '4px'; }}
                                onMouseLeave={(e) => { e.target.style.color = 'var(--text-secondary)'; e.target.style.paddingLeft = '0'; }}>
                                {cat}
                            </Link>
                        ))}
                    </div>

                    <div>
                        <h4 className="font-bold mb-5" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>Contact</h4>
                        <div className="space-y-4">
                            <p className="flex items-center gap-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
                                <FiMapPin size={15} style={{ color: accentColor, flexShrink: 0 }} /> Mumbai, Maharashtra, India
                            </p>
                            <p className="flex items-center gap-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
                                <FiPhone size={15} style={{ color: accentColor, flexShrink: 0 }} /> +91 98765 43210
                            </p>
                            <p className="flex items-center gap-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
                                <FiMail size={15} style={{ color: accentColor, flexShrink: 0 }} /> support@ekart.com
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="py-5" style={{ borderTop: '1px solid var(--border-color)' }}>
                <div className="container flex flex-col md:flex-row items-center justify-between gap-3">
                    <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                        © {new Date().getFullYear()} eKart. All rights reserved.
                    </p>
                    <div className="flex gap-3">
                        {['Visa', 'MasterCard', 'UPI', 'PayPal'].map((m) => (
                            <span key={m} className="text-xs font-semibold px-3 py-1.5 rounded-lg"
                                style={{ background: 'var(--bg-secondary)', color: 'var(--text-muted)', border: '1px solid var(--border-color)' }}>
                                {m}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
