// Csak bejelentkezett felhasználót enged tovább, mást a /login oldalra küld.
import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../../context/AuthContext.jsx';

function ProtectedRoute() {
    const { isAuthenticated } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;
