import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

/**
 * useCart Hook - استخدام بيانات السلة
 * يوفر جميع حالات وعمليات السلة
 */
export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart يجب أن يستخدم داخل CartProvider');
  }

  return context;
}

export default useCart;
