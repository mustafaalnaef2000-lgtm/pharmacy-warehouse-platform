import React from 'react';
import PropTypes from 'prop-types';
import styles from './AuthLayout.module.css';

const AuthLayout = ({ children }) => {
  return (
    <div className={styles.layout}>
      {/* Left Side - Form Area */}
      <div className={styles.formSection}>
        {/* Mobile-only compact brand header */}
        <div className={styles.mobileHeader}>
          <div className={styles.mobileLogo}>ص</div>
          <div className={styles.mobileTitles}>
            <h1 className={styles.mobileTitle}>صيدليات المستودع</h1>
            <p className={styles.mobileSubtitle}>منصة موثوقة للتجار والصيدليات</p>
          </div>
        </div>

        <div className={styles.formContainer}>
          {children}
        </div>

        <p className={styles.authCredit}>
          © {new Date().getFullYear()} — تصميم وتطوير{' '}
          <strong>المهندس مصطفى النايف</strong>
        </p>
      </div>

      {/* Right Side - Decorative/Branding Area */}
      <div className={styles.brandingSection}>
        <div className={styles.brandingContent}>
          <div className={styles.brandLogo}>
            <svg
              viewBox="0 0 100 100"
              className={styles.logoIcon}
            >
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <text
                x="50"
                y="55"
                textAnchor="middle"
                fontSize="36"
                fontWeight="bold"
                fill="currentColor"
              >
                ص
              </text>
            </svg>
          </div>

          <h1 className={styles.brandTitle}>
            صيدليات المستودع
          </h1>

          <p className={styles.brandSubtitle}>
            منصة موثوقة للتجار والصيدليات
          </p>

          <p className={styles.brandDescription}>
            تسوق آمن وسريع، إدارة محفظة سهلة، دعم عملاء
            متميز. كل شيء في مكان واحد.
          </p>

          <div className={styles.features}>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>✓</div>
              <span>تسليم سريع وآمن</span>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>✓</div>
              <span>أسعار تنافسية</span>
            </div>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>✓</div>
              <span>دعم 24/7</span>
            </div>
          </div>
        </div>

        <div className={styles.brandCredit}>
          © {new Date().getFullYear()} — تصميم وتطوير{' '}
          <strong>المهندس مصطفى النايف</strong>
        </div>
      </div>
    </div>
  );
};

AuthLayout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default AuthLayout;
