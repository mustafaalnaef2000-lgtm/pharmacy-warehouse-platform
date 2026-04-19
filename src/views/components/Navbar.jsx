import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { Link, useNavigate } from 'react-router-dom';
import {
  AiOutlineBell,
  AiOutlineShoppingCart,
  AiOutlineMenu,
  AiOutlineLogout,
  AiOutlineUser,
  AiOutlineSetting,
} from 'react-icons/ai';
import { useAuth, useCart, useNotifications } from '../../models/hooks';
import SearchBar from './SearchBar';
import Badge from './Badge';
import styles from './Navbar.module.css';

const Navbar = ({
  user: propUser,
  onLogout,
  onMobileMenuClick,
  showMenuButton = true,
}) => {
  const navigate = useNavigate();
  const { user: authUser, logout: authLogout } = useAuth();
  const { items } = useCart();
  const { unreadCount: notifUnread } = useNotifications();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const userMenuRef = useRef(null);

  const user = propUser || authUser;
  const unreadCount = notifUnread ?? 0;
  const cartCount = items?.length || 0;

  // Close user menu on outside click
  useEffect(() => {
    if (!showUserMenu) return;
    const handler = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handler);
    document.addEventListener('touchstart', handler);
    return () => {
      document.removeEventListener('mousedown', handler);
      document.removeEventListener('touchstart', handler);
    };
  }, [showUserMenu]);

  const handleLogout = async () => {
    setShowUserMenu(false);
    try {
      if (onLogout) {
        await onLogout();
      } else {
        await authLogout();
      }
    } finally {
      navigate('/login', { replace: true });
    }
  };

  const initials = (user?.name || '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0])
    .join('');

  const cartPath =
    user?.type === 'pharmacy' ? '/pharmacy/cart' : null;

  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        {/* Mobile menu toggle — sits on the start side */}
        {showMenuButton && (
          <button
            className={styles.mobileMenuButton}
            onClick={onMobileMenuClick}
            aria-label="فتح القائمة"
            type="button"
          >
            <AiOutlineMenu />
          </button>
        )}

        {/* Brand */}
        <div className={styles.logoSection}>
          <h1 className={styles.brand}>صيدليات المستودع</h1>
        </div>

        {/* Search (desktop) */}
        <div className={styles.searchSection}>
          <SearchBar placeholder="ابحث عن الأدوية..." />
        </div>

        {/* Right-side actions */}
        <div className={styles.rightSection}>
          <Link
            to="/notifications"
            className={styles.iconButton}
            aria-label="الإشعارات"
          >
            <AiOutlineBell className={styles.icon} />
            {unreadCount > 0 && (
              <span className={styles.iconBadge} aria-hidden="true">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </Link>

          {cartPath && (
            <Link
              to={cartPath}
              className={styles.iconButton}
              aria-label="سلة المشتريات"
            >
              <AiOutlineShoppingCart className={styles.icon} />
              {cartCount > 0 && (
                <span
                  className={`${styles.iconBadge} ${styles.iconBadgeAccent}`}
                  aria-hidden="true"
                >
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Link>
          )}

          <div className={styles.userMenu} ref={userMenuRef}>
            <button
              className={styles.userButton}
              onClick={() => setShowUserMenu((v) => !v)}
              aria-haspopup="menu"
              aria-expanded={showUserMenu}
              type="button"
            >
              <div className={styles.avatar}>
                {user?.avatar ? (
                  <img src={user.avatar} alt={user.name || ''} />
                ) : (
                  <span>{initials || 'م'}</span>
                )}
              </div>
              <span className={styles.userInfo}>
                <span className={styles.userName}>{user?.name || 'مستخدم'}</span>
                {user?.type && (
                  <span className={styles.userRole}>
                    {user.type === 'pharmacy'
                      ? 'صيدلية'
                      : user.type === 'warehouse'
                      ? 'مستودع'
                      : 'مدير النظام'}
                  </span>
                )}
              </span>
            </button>

            {showUserMenu && (
              <div className={styles.dropdown} role="menu">
                <Link
                  to="/profile"
                  className={styles.dropdownItem}
                  onClick={() => setShowUserMenu(false)}
                  role="menuitem"
                >
                  <AiOutlineUser />
                  <span>الملف الشخصي</span>
                </Link>
                <Link
                  to="/profile"
                  className={styles.dropdownItem}
                  onClick={() => setShowUserMenu(false)}
                  role="menuitem"
                >
                  <AiOutlineSetting />
                  <span>الإعدادات</span>
                </Link>
                <hr className={styles.divider} />
                <button
                  onClick={handleLogout}
                  className={`${styles.dropdownItem} ${styles.logout}`}
                  role="menuitem"
                  type="button"
                >
                  <AiOutlineLogout />
                  <span>تسجيل الخروج</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

Navbar.propTypes = {
  user: PropTypes.shape({
    name: PropTypes.string,
    avatar: PropTypes.string,
    type: PropTypes.oneOf(['pharmacy', 'warehouse', 'admin']),
  }),
  onLogout: PropTypes.func,
  onMobileMenuClick: PropTypes.func,
  showMenuButton: PropTypes.bool,
};

export default Navbar;
