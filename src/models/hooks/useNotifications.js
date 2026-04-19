import { useContext } from 'react';
import { NotificationContext } from '../context/NotificationContext';

/**
 * useNotifications Hook - استخدام بيانات الإشعارات
 * يوفر جميع حالات وعمليات الإشعارات
 */
export function useNotifications() {
  const context = useContext(NotificationContext);

  if (!context) {
    throw new Error('useNotifications يجب أن يستخدم داخل NotificationProvider');
  }

  return context;
}

export default useNotifications;
