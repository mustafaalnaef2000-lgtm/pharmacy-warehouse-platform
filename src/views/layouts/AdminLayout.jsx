import React, { useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import {
  AiOutlineDashboard,
  AiOutlineTeam,
  AiOutlineCreditCard,
  AiOutlineSetting,
} from 'react-icons/ai';
import { useAuth } from '../../models/hooks/useAuth';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import styles from './AdminLayout.module.css';

const AdminLayout = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1025px)');
    const handler = (e) => {
      if (e.matches) setMobileOpen(false);
    };
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);

  const adminSidebarItems = [
    { label: 'لوحة التحكم', icon: AiOutlineDashboard, path: '/admin/dashboard' },
    { label: 'إدارة المستخدمين', icon: AiOutlineTeam, path: '/admin/users' },
    { label: 'الاشتراكات', icon: AiOutlineCreditCard, path: '/admin/subscriptions' },
    { label: 'الإعدادات', icon: AiOutlineSetting, path: '/profile' },
  ];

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
      className={`${styles.layout} ${styles.admin} ${
        sidebarCollapsed ? styles.collapsed : ''
      }`}
    >
      <Sidebar
        items={adminSidebarItems}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((v) => !v)}
        logo="إدارة النظام"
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
          <p>© {new Date().getFullYear()} منصة ربط الصيدليات بمستودعات الأدوية — لوحة الإدارة.</p>
          <p className={styles.credit}>
            تصميم وتطوير <strong>المهندس مصطفى النايف</strong>
          </p>
        </footer>
      </div>
    </div>
  );
};

export default AdminLayout;
