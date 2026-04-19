import React, { useCallback, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import {
  AiOutlineCheck,
  AiOutlineClose,
  AiOutlineWarning,
  AiOutlineInfo,
} from 'react-icons/ai';
import styles from './Alert.module.css';

const alertIcons = {
  success: AiOutlineCheck,
  error: AiOutlineClose,
  warning: AiOutlineWarning,
  info: AiOutlineInfo,
};

const Alert = ({
  type = 'info',
  message,
  onClose,
  closable = true,
  icon = true,
  autoDismiss = 0,
}) => {
  const [isVisible, setIsVisible] = useState(true);

  const handleClose = useCallback(() => {
    setIsVisible(false);
    onClose?.();
  }, [onClose]);

  useEffect(() => {
    if (autoDismiss && autoDismiss > 0) {
      const timer = setTimeout(() => {
        handleClose();
      }, autoDismiss);
      return () => clearTimeout(timer);
    }
  }, [autoDismiss, handleClose]);

  if (!isVisible) {
    return null;
  }

  const IconComponent = icon ? alertIcons[type] : null;

  return (
    <div className={`${styles.alert} ${styles[type]}`}>
      {IconComponent && (
        <IconComponent className={styles.icon} />
      )}

      <p className={styles.message}>{message}</p>

      {closable && (
        <button
          onClick={handleClose}
          className={styles.closeButton}
          aria-label="إغلاق"
        >
          <AiOutlineClose />
        </button>
      )}
    </div>
  );
};

Alert.propTypes = {
  type: PropTypes.oneOf([
    'success',
    'error',
    'warning',
    'info',
  ]),
  message: PropTypes.string.isRequired,
  onClose: PropTypes.func,
  closable: PropTypes.bool,
  icon: PropTypes.bool,
  autoDismiss: PropTypes.number,
};

export default Alert;
