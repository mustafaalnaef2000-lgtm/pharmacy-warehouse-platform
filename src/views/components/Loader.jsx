import React from 'react';
import PropTypes from 'prop-types';
import styles from './Loader.module.css';

const Loader = ({
  size = 'md',
  fullPage = false,
  text,
}) => {
  const loaderClasses = [
    styles.loader,
    styles[size],
    fullPage && styles.fullPage,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={loaderClasses}>
      <div className={styles.spinner}>
        <svg viewBox="0 0 50 50">
          <circle
            cx="25"
            cy="25"
            r="20"
            fill="none"
            strokeWidth="4"
          />
        </svg>
      </div>

      {text && (
        <p className={styles.text}>{text}</p>
      )}
    </div>
  );
};

Loader.propTypes = {
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  fullPage: PropTypes.bool,
  text: PropTypes.string,
};

export default Loader;
