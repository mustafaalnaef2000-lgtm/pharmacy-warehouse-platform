import React, { useState, useRef } from 'react';
import PropTypes from 'prop-types';
import { AiOutlineSearch, AiOutlineClose } from 'react-icons/ai';
import { useDebounce } from '../../models/hooks';
import styles from './SearchBar.module.css';

const SearchBar = ({
  onSearch,
  placeholder = 'بحث...',
  debounceMs = 300,
  value: propValue = '',
  onChange,
  loading = false,
}) => {
  const [value, setValue] = useState(propValue);
  const debouncedValue = useDebounce(value, debounceMs);
  const inputRef = useRef(null);

  React.useEffect(() => {
    if (onChange) {
      onChange(value);
    }
  }, [value, onChange]);

  React.useEffect(() => {
    if (onSearch) {
      onSearch(debouncedValue);
    }
  }, [debouncedValue, onSearch]);

  const handleClear = () => {
    setValue('');
    inputRef.current?.focus();
  };

  return (
    <div className={styles.container}>
      <AiOutlineSearch className={styles.icon} />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className={styles.input}
        aria-label="حقل البحث"
      />

      {value && (
        <button
          onClick={handleClear}
          className={styles.clearButton}
          aria-label="حذف النص"
          type="button"
        >
          <AiOutlineClose />
        </button>
      )}

      {loading && (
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
      )}
    </div>
  );
};

SearchBar.propTypes = {
  onSearch: PropTypes.func,
  placeholder: PropTypes.string,
  debounceMs: PropTypes.number,
  value: PropTypes.string,
  onChange: PropTypes.func,
  loading: PropTypes.bool,
};

export default SearchBar;
