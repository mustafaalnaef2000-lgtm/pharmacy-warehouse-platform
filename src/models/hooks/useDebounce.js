import { useEffect, useState } from 'react';

/**
 * useDebounce Hook - إرجاء القيمة المتغيرة
 * ينتظر المدة المحددة قبل تحديث القيمة
 */
export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;
