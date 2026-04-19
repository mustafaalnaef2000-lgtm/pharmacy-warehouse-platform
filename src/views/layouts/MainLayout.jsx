import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import {
  AiOutlineDashboard,
  AiOutlineAppstore,
  AiOutlineShoppingCart,
  AiOutlineFileText,
  AiOutlineBell,
  AiOutlineUser,
  AiOutlineStar,
  AiOutlineGift,
  AiOutlineCreditCard,
} from 'react-icons/ai';
import { useAuth } from '../../models/hooks/useAuth';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import styles from './MainLayout.module.css';

const MainLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close the mobile drawer when the viewport grows past tablet
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1025px)');
    const handler = (e) => {
      if (e.matches) setMobileOpen(false);
    };
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);

  const role = user?.type || 'pharmacy';

  const getSidebarItems = () => {
    if (role === 'pharmacy') {
      return [
        { label: 'لوحة التحكم', icon: AiOutlineDashboard, path: '/pharmacy/dashboard' },
        { label: 'كتالوج المنتجات', icon: AiOutlineAppstore, path: '/pharmacy/catalog' },
        { label: 'سلة المشتريات', icon: AiOutlineShoppingCart, path: '/pharmacy/cart' },
        { label: 'طلباتي', icon: AiOutlineFileText, path: '/pharmacy/orders' },
        { label: 'الفواتير', icon: AiOutlineCreditCard, path: '/pharmacy/invoices' },
        { label: 'الإشعارات', icon: AiOutlineBell, path: '/notifications' },
        { label: 'الملف الشخصي', icon: AiOutlineUser, path: '/profile' },
      ];
    }
    if (role === 'warehouse') {
      return [
        { label: 'لوحة التحكم', icon: AiOutlineDashboard, path: '/warehouse/dashboard' },
        { label: 'إدارة المنتجات', icon: AiOutlineAppstore, path: '/warehouse/products' },
        { label: 'الطلبات الواردة', icon: AiOutlineFileText, path: '/warehouse/orders' },
        { label: 'العروض والخصومات', icon: AiOutlineGift, path: '/warehouse/promotions' },
        { label: 'الإشعارات', icon: AiOutlineBell, path: '/notifications' },
        { label: 'الملف الشخصي', icon: AiOutlineUser, path: '/profile' },
      ];
    }
    return [
      { label: 'لوحة التحكم', icon: AiOutlineDashboard, path: '/admin/dashboard' },
      { label: 'إدارة المستخدمين', icon: AiOutlineUser, path: '/admin/users' },
      { label: 'الاشتراكات', icon: AiOutlineStar, path: '/admin/subscriptions' },
    ];
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.error('Logout failed', err);
    } finally {
      navigate('/login', { replace: true });
    }
  };

  return (
    <div
      className={`${styles.layout} ${
        sidebarCollapsed ? styles.collapsed : ''
      }`}
    >
      <Sidebar
        items={getSidebarItems()}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((v) => !v)}
        logo="صيدليات المستودع"
        isMobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />
      <div className={styles.mainContent}>
        <Navbar
          onLogout={handleLogout}
          onMobileMenuClick={() => setMobileOpen(true)}
        />
        <main className={styles.content}>
          <Outlet />
        </main>
        <footer className={styles.footer}>
          <p>
            © {new Date().getFullYear()} منصة ربط الصيدليات بمستودعات الأدوية. جميع الحقوق محفوظة.
          </p>
          <p className={styles.credit}>
            تصميم وتطوير <strong>المهندس مصطفى النايف</strong>
          </p>
        </footer>
      </div>
    </div>
  );
};

export default MainLayout;
