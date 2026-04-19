import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { AiOutlineDown } from 'react-icons/ai';
import styles from './FilterPanel.module.css';

const FilterPanel = ({
  filters = [],
  values = {},
  onChange,
  collapsible = true,
  onReset,
}) => {
  const [expandedFilters, setExpandedFilters] = useState({});

  const toggleFilter = (filterKey) => {
    setExpandedFilters((prev) => ({
      ...prev,
      [filterKey]: !prev[filterKey],
    }));
  };

  const handleCheckboxChange = (filterKey, optionValue) => {
    const currentValues = values[filterKey] || [];
    const newValues = currentValues.includes(optionValue)
      ? currentValues.filter((v) => v !== optionValue)
      : [...currentValues, optionValue];

    onChange({
      ...values,
      [filterKey]: newValues,
    });
  };

  const handleRadioChange = (filterKey, optionValue) => {
    onChange({
      ...values,
      [filterKey]: optionValue,
    });
  };

  const handleRangeChange = (filterKey, field, value) => {
    const currentRange = values[filterKey] || { min: 0, max: 100 };
    onChange({
      ...values,
      [filterKey]: {
        ...currentRange,
        [field]: value,
      },
    });
  };

  const handleSelectChange = (filterKey, value) => {
    onChange({
      ...values,
      [filterKey]: value,
    });
  };

  return (
    <aside className={styles.panel}>
      <div className={styles.header}>
        <h3 className={styles.title}>الفلاتر</h3>
        {onReset && (
          <button
            onClick={onReset}
            className={styles.resetButton}
          >
            إعادة تعيين
          </button>
        )}
      </div>

      <div className={styles.filters}>
        {filters.map((filter) => {
          const isExpanded =
            !collapsible || expandedFilters[filter.key] !== false;

          return (
            <div key={filter.key} className={styles.filter}>
              {collapsible && (
                <button
                  className={`${styles.filterHeader} ${
                    isExpanded ? styles.expanded : ''
                  }`}
                  onClick={() => toggleFilter(filter.key)}
                >
                  <span>{filter.label}</span>
                  <AiOutlineDown className={styles.icon} />
                </button>
              )}

              {!collapsible && (
                <div className={styles.filterLabel}>
                  {filter.label}
                </div>
              )}

              {isExpanded && (
                <div className={styles.filterContent}>
                  {filter.type === 'checkbox' &&
                    filter.options?.map((option) => (
                      <label
                        key={option.value}
                        className={styles.checkboxLabel}
                      >
                        <input
                          type="checkbox"
                          checked={
                            values[filter.key]?.includes(
                              option.value
                            ) || false
                          }
                          onChange={() =>
                            handleCheckboxChange(
                              filter.key,
                              option.value
                            )
                          }
                          className={styles.checkbox}
                        />
                        <span>{option.label}</span>
                      </label>
                    ))}

                  {filter.type === 'radio' &&
                    filter.options?.map((option) => (
                      <label
                        key={option.value}
                        className={styles.radioLabel}
                      >
                        <input
                          type="radio"
                          name={filter.key}
                          checked={
                            values[filter.key] === option.value
                          }
                          onChange={() =>
                            handleRadioChange(
                              filter.key,
                              option.value
                            )
                          }
                          className={styles.radio}
                        />
                        <span>{option.label}</span>
                      </label>
                    ))}

                  {filter.type === 'range' && (
                    <div className={styles.rangeInputs}>
                      <div className={styles.rangeInput}>
                        <label>من</label>
                        <input
                          type="number"
                          value={
                            values[filter.key]?.min || 0
                          }
                          onChange={(e) =>
                            handleRangeChange(
                              filter.key,
                              'min',
                              parseInt(e.target.value)
                            )
                          }
                        />
                      </div>
                      <div className={styles.rangeInput}>
                        <label>إلى</label>
                        <input
                          type="number"
                          value={
                            values[filter.key]?.max || 100
                          }
                          onChange={(e) =>
                            handleRangeChange(
                              filter.key,
                              'max',
                              parseInt(e.target.value)
                            )
                          }
                        />
                      </div>
                    </div>
                  )}

                  {filter.type === 'select' && (
                    <select
                      value={values[filter.key] || ''}
                      onChange={(e) =>
                        handleSelectChange(
                          filter.key,
                          e.target.value
                        )
                      }
                      className={styles.select}
                    >
                      <option value="">اختر...</option>
                      {filter.options?.map((option) => (
                        <option
                          key={option.value}
                          value={option.value}
                        >
                          {option.label}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
};

FilterPanel.propTypes = {
  filters: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      type: PropTypes.oneOf([
        'checkbox',
        'radio',
        'range',
        'select',
      ]).isRequired,
      options: PropTypes.arrayOf(
        PropTypes.shape({
          value: PropTypes.any.isRequired,
          label: PropTypes.string.isRequired,
        })
      ),
    })
  ),
  values: PropTypes.object,
  onChange: PropTypes.func.isRequired,
  collapsible: PropTypes.bool,
  onReset: PropTypes.func,
};

export default FilterPanel;
