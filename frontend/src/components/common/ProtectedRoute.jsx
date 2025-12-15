import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user, loading } = useContext(AuthContext);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!user) {
        return <Navigate to="/login" />;
    }

    // Role-based access control
    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // If user is admin and tries to access restricted page, send to dashboard
        if (user.role === 'admin') {
            return <Navigate to="/admin-dashboard" />;
        }
        // Otherwise send to home
        return <Navigate to="/" />;
    }

    return children;
};

export default ProtectedRoute;
