import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { AiOutlineUp, AiOutlineDown } from 'react-icons/ai';
import styles from './DataTable.module.css';

const SkeletonRow = ({ colCount }) => (
  <tr className={styles.skeletonRow}>
    {Array.from({ length: colCount }).map((_, i) => (
      <td key={i}>
        <div className={styles.skeletonCell} />
      </td>
    ))}
  </tr>
);

const DataTable = ({
  columns = [],
  data = [],
  sortable = false,
  onRowClick,
  loading = false,
  emptyMessage = 'لا توجد بيانات',
}) => {
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: 'asc',
  });

  const handleSort = (key) => {
    if (!sortable) return;

    setSortConfig((prev) => ({
      key,
      direction:
        prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  let displayData = [...data];

  if (sortable && sortConfig.key) {
    displayData.sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }

  const renderHeaderIcon = (columnKey) => {
    if (!sortable) return null;
    if (sortConfig.key !== columnKey) {
      return null;
    }
    return sortConfig.direction === 'asc' ? (
      <AiOutlineUp className={styles.sortIcon} />
    ) : (
      <AiOutlineDown className={styles.sortIcon} />
    );
  };

  return (
    <div className={styles.container}>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                onClick={() => handleSort(column.key)}
                className={
                  column.sortable || sortable ? styles.sortable : ''
                }
              >
                <span className={styles.headerContent}>
                  {column.label}
                  {renderHeaderIcon(column.key)}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <SkeletonRow key={i} colCount={columns.length} />
            ))
          ) : displayData.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className={styles.empty}>
                {emptyMessage}
              </td>
            </tr>
          ) : (
            displayData.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                onClick={() => onRowClick?.(row)}
                className={onRowClick ? styles.clickable : ''}
              >
                {columns.map((column) => (
                  <td key={column.key}>
                    {column.render
                      ? column.render(row[column.key], row)
                      : row[column.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

DataTable.propTypes = {
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      render: PropTypes.func,
      sortable: PropTypes.bool,
    })
  ),
  data: PropTypes.array,
  sortable: PropTypes.bool,
  onRowClick: PropTypes.func,
  loading: PropTypes.bool,
  emptyMessage: PropTypes.string,
};

export default DataTable;
