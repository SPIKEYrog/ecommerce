import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, roles = [] }) => {
    const { isAuthenticated, user } = useSelector((s) => s.auth);

    if (!isAuthenticated) return <Navigate to="/login" replace />;
    if (roles.length > 0 && !roles.includes(user?.role)) return <Navigate to="/" replace />;

    return children;
};

export default ProtectedRoute;
