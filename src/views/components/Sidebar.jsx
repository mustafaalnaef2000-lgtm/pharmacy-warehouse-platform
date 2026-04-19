import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Link, useLocation } from 'react-router-dom';
import {
  AiOutlineMenu,
  AiOutlineClose,
  AiOutlineRight,
} from 'react-icons/ai';
import styles from './Sidebar.module.css';

const Sidebar = ({
  items = [],
  collapsed = false,
  onToggle,
  logo,
  isMobileOpen = false,
  onMobileClose,
}) => {
  const location = useLocation();
  const [expandedItems, setExpandedItems] = useState({});

  // Close mobile drawer whenever navigation occurs
  useEffect(() => {
    if (isMobileOpen && onMobileClose) {
      onMobileClose();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  // Prevent body scroll while mobile drawer is open
  useEffect(() => {
    if (isMobileOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isMobileOpen]);

  const toggleExpand = (itemPath) => {
    setExpandedItems((prev) => ({
      ...prev,
      [itemPath]: !prev[itemPath],
    }));
  };

  const isItemActive = (path) => {
    if (!path) return false;
    if (location.pathname === path) return true;
    // Mark parent routes as active when child is active
    return path !== '/' && location.pathname.startsWith(`${path}/`);
  };

  const renderItem = (item, level = 0) => {
    const isActive = isItemActive(item.path);
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems[item.path];

    return (
      <div key={item.path} className={styles.itemWrapper}>
        <Link
          to={item.path}
          className={`${styles.item} ${isActive ? styles.active : ''}`}
          style={{ paddingInlineStart: `${16 + level * 16}px` }}
          title={collapsed && !isMobileOpen ? item.label : undefined}
        >
          {item.icon && <item.icon className={styles.itemIcon} />}
          <span className={styles.itemLabel}>{item.label}</span>
          {hasChildren && (
            <button
              className={`${styles.expandButton} ${isExpanded ? styles.expanded : ''}`}
              onClick={(e) => {
                e.preventDefault();
                toggleExpand(item.path);
              }}
              aria-label="توسيع"
            >
              <AiOutlineRight />
            </button>
          )}
        </Link>

        {hasChildren && isExpanded && (
          <div className={styles.subItems}>
            {item.children.map((child) => renderItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  const sidebarClass = [
    styles.sidebar,
    collapsed ? styles.collapsed : '',
    isMobileOpen ? styles.mobileOpen : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      {/* Mobile Overlay — placed AFTER sidebar in DOM for correct stacking */}
      <div
        className={`${styles.overlay} ${isMobileOpen ? styles.overlayVisible : ''}`}
        onClick={onMobileClose}
        aria-hidden="true"
      />

      {/* Sidebar */}
      <aside className={sidebarClass} aria-label="القائمة الجانبية">
        <div className={styles.header}>
          {logo && !collapsed && (
            <div className={styles.logo}>
              <span className={styles.logoMark}>ص</span>
              <span className={styles.logoText}>{logo}</span>
            </div>
          )}
          {collapsed && (
            <div className={styles.logoMarkCollapsed}>ص</div>
          )}

          {/* Desktop collapse/expand toggle */}
          <button
            className={styles.collapseButton}
            onClick={onToggle}
            aria-label={collapsed ? 'توسيع القائمة' : 'تصغير القائمة'}
            type="button"
          >
            {collapsed ? <AiOutlineMenu /> : <AiOutlineRight />}
          </button>

          {/* Mobile close button */}
          <button
            className={styles.mobileCloseButton}
            onClick={onMobileClose}
            aria-label="إغلاق القائمة"
            type="button"
          >
            <AiOutlineClose />
          </button>
        </div>

        <nav className={styles.nav}>
          {items.map((item) => renderItem(item))}
        </nav>
      </aside>
    </>
  );
};

Sidebar.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      icon: PropTypes.elementType,
      path: PropTypes.string.isRequired,
      children: PropTypes.array,
    })
  ),
  collapsed: PropTypes.bool,
  onToggle: PropTypes.func,
  logo: PropTypes.node,
  isMobileOpen: PropTypes.bool,
  onMobileClose: PropTypes.func,
};

export default Sidebar;
