import React from 'react';
import PropTypes from 'prop-types';
import styles from './Card.module.css';

const Card = ({
  children,
  title,
  subtitle,
  image,
  footer,
  onClick,
  hoverable = false,
  className = '',
}) => {
  const cardClasses = [
    styles.card,
    hoverable && styles.hoverable,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={cardClasses}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyPress={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                onClick(e);
              }
            }
          : undefined
      }
    >
      {image && (
        <div className={styles.imageContainer}>
          <img
            src={image}
            alt={title || 'card image'}
            className={styles.image}
          />
        </div>
      )}

      <div className={styles.content}>
        {title && (
          <h3 className={styles.title}>{title}</h3>
        )}

        {subtitle && (
          <p className={styles.subtitle}>{subtitle}</p>
        )}

        {children && (
          <div className={styles.body}>{children}</div>
        )}
      </div>

      {footer && (
        <div className={styles.footer}>{footer}</div>
      )}
    </div>
  );
};

Card.propTypes = {
  children: PropTypes.node,
  title: PropTypes.string,
  subtitle: PropTypes.string,
  image: PropTypes.string,
  footer: PropTypes.node,
  onClick: PropTypes.func,
  hoverable: PropTypes.bool,
  className: PropTypes.string,
};

export default Card;
