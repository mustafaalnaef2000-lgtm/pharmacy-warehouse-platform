import { Navigate } from 'react-router-dom';
import { useAuth } from '../../models/hooks/useAuth';

const RoleBasedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.type)) {
    const redirectMap = {
      pharmacy: '/pharmacy/dashboard',
      warehouse: '/warehouse/dashboard',
      admin: '/admin/dashboard',
    };
    return <Navigate to={redirectMap[user.type] || '/login'} replace />;
  }

  return children;
};

export default RoleBasedRoute;
