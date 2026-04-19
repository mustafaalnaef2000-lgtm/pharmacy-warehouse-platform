import { AuthProvider } from './AuthContext';
import { CartProvider } from './CartContext';
import { NotificationProvider } from './NotificationContext';

/**
 * AppProvider - Wraps all context providers together
 * Nesting order matters for dependencies
 */
export function AppProvider({ children }) {
  return (
    <AuthProvider>
      <NotificationProvider>
        <CartProvider>{children}</CartProvider>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default AppProvider;
