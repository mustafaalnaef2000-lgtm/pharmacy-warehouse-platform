import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../../models/hooks/useAuth';

// Guards
import ProtectedRoute from '../guards/ProtectedRoute';
import RoleBasedRoute from '../guards/RoleBasedRoute';
import SubscriptionGuard from '../guards/SubscriptionGuard';

// Layouts
import MainLayout from '../../views/layouts/MainLayout';
import AuthLayout from '../../views/layouts/AuthLayout';
import AdminLayout from '../../views/layouts/AdminLayout';

// Public Pages
import LandingPage from '../../views/pages/public/LandingPage';
import NotFoundPage from '../../views/pages/public/NotFoundPage';

// Auth Pages
import LoginPage from '../../views/pages/auth/LoginPage';
import RegisterPage from '../../views/pages/auth/RegisterPage';
import ForgotPasswordPage from '../../views/pages/auth/ForgotPasswordPage';
import ResetPasswordPage from '../../views/pages/auth/ResetPasswordPage';

// Pharmacy Pages
import PharmacyDashboard from '../../views/pages/pharmacy/DashboardPage';
import CatalogPage from '../../views/pages/pharmacy/CatalogPage';
import ProductDetailPage from '../../views/pages/pharmacy/ProductDetailPage';
import CartPage from '../../views/pages/pharmacy/CartPage';
import PharmacyOrders from '../../views/pages/pharmacy/OrdersPage';
import PharmacyOrderDetail from '../../views/pages/pharmacy/OrderDetailPage';
import PharmacyInvoices from '../../views/pages/pharmacy/InvoicesPage';

// Warehouse Pages
import WarehouseDashboard from '../../views/pages/warehouse/DashboardPage';
import ProductsManagePage from '../../views/pages/warehouse/ProductsManagePage';
import AddProductPage from '../../views/pages/warehouse/AddProductPage';
import WarehouseOrders from '../../views/pages/warehouse/OrdersPage';
import WarehouseOrderDetail from '../../views/pages/warehouse/OrderDetailPage';
import PromotionsPage from '../../views/pages/warehouse/PromotionsPage';

// Admin Pages
import AdminDashboard from '../../views/pages/admin/DashboardPage';
import UsersManagePage from '../../views/pages/admin/UsersManagePage';
import SubscriptionsPage from '../../views/pages/admin/SubscriptionsPage';

// Shared Pages
import ProfilePage from '../../views/pages/shared/ProfilePage';
import NotificationsPage from '../../views/pages/shared/NotificationsPage';
import MessagesPage from '../../views/pages/shared/MessagesPage';

const AppRoutes = () => {
  const { isAuthenticated, user } = useAuth();

  const getDefaultRoute = () => {
    if (!isAuthenticated) return '/login';
    switch (user?.type) {
      case 'pharmacy': return '/pharmacy/dashboard';
      case 'warehouse': return '/warehouse/dashboard';
      case 'admin': return '/admin/dashboard';
      default: return '/login';
    }
  };

  return (
    <Routes>
      {/* ===== Public Routes ===== */}
      <Route path="/" element={<LandingPage />} />

      {/* ===== Auth Routes ===== */}
      <Route path="/login" element={
        isAuthenticated ? <Navigate to={getDefaultRoute()} replace /> : <LoginPage />
      } />
      <Route path="/register" element={
        isAuthenticated ? <Navigate to={getDefaultRoute()} replace /> : <RegisterPage />
      } />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password/:token" element={<ResetPasswordPage />} />

      {/* ===== Pharmacy Routes ===== */}
      <Route path="/pharmacy" element={
        <ProtectedRoute>
          <RoleBasedRoute allowedRoles={['pharmacy']}>
            <SubscriptionGuard>
              <MainLayout />
            </SubscriptionGuard>
          </RoleBasedRoute>
        </ProtectedRoute>
      }>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<PharmacyDashboard />} />
        <Route path="catalog" element={<CatalogPage />} />
        <Route path="products/:id" element={<ProductDetailPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="orders" element={<PharmacyOrders />} />
        <Route path="orders/:id" element={<PharmacyOrderDetail />} />
        <Route path="invoices" element={<PharmacyInvoices />} />
      </Route>

      {/* ===== Warehouse Routes ===== */}
      <Route path="/warehouse" element={
        <ProtectedRoute>
          <RoleBasedRoute allowedRoles={['warehouse']}>
            <SubscriptionGuard>
              <MainLayout />
            </SubscriptionGuard>
          </RoleBasedRoute>
        </ProtectedRoute>
      }>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<WarehouseDashboard />} />
        <Route path="products" element={<ProductsManagePage />} />
        <Route path="products/new" element={<AddProductPage />} />
        <Route path="products/:id/edit" element={<AddProductPage />} />
        <Route path="orders" element={<WarehouseOrders />} />
        <Route path="orders/:id" element={<WarehouseOrderDetail />} />
        <Route path="promotions" element={<PromotionsPage />} />
      </Route>

      {/* ===== Admin Routes ===== */}
      <Route path="/admin" element={
        <ProtectedRoute>
          <RoleBasedRoute allowedRoles={['admin']}>
            <AdminLayout />
          </RoleBasedRoute>
        </ProtectedRoute>
      }>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<UsersManagePage />} />
        <Route path="subscriptions" element={<SubscriptionsPage />} />
      </Route>

      {/* ===== Shared Routes (Protected) ===== */}
      <Route path="/profile" element={
        <ProtectedRoute>
          <MainLayout />
        </ProtectedRoute>
      }>
        <Route index element={<ProfilePage />} />
      </Route>

      <Route path="/notifications" element={
        <ProtectedRoute>
          <MainLayout />
        </ProtectedRoute>
      }>
        <Route index element={<NotificationsPage />} />
      </Route>

      <Route path="/messages/:orderId" element={
        <ProtectedRoute>
          <MainLayout />
        </ProtectedRoute>
      }>
        <Route index element={<MessagesPage />} />
      </Route>

      {/* ===== 404 ===== */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;
