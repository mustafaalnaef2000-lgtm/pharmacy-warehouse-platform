import React from 'react';
import PropTypes from 'prop-types';
import styles from './Badge.module.css';

const Badge = ({
  text,
  children,
  variant = 'primary',
  size = 'md',
  dot = false,
  className = '',
}) => {
  const badgeClasses = [
    styles.badge,
    styles[variant],
    styles[size],
    dot && styles.withDot,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={badgeClasses}>
      {dot && <span className={styles.dot} />}
      {text ?? children}
    </span>
  );
};

Badge.propTypes = {
  text: PropTypes.node,
  children: PropTypes.node,
  variant: PropTypes.oneOf([
    'success',
    'warning',
    'danger',
    'info',
    'primary',
    'gray',
  ]),
  size: PropTypes.oneOf(['sm', 'md']),
  dot: PropTypes.bool,
  className: PropTypes.string,
};

export default Badge;
