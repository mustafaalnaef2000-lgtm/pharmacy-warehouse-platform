import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../models/hooks/useAuth';
import Loader from '../../views/components/Loader';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <Loader fullPage text="جاري التحميل..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
