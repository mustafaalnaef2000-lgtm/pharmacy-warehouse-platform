import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

/**
 * useAuth Hook - استخدام بيانات المصادقة
 * يوفر جميع حالات وعمليات المصادقة
 */
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth يجب أن يستخدم داخل AuthProvider');
  }

  return context;
}

export default useAuth;
