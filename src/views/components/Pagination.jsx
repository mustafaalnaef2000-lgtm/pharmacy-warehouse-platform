import React from 'react';
import PropTypes from 'prop-types';
import {
  AiOutlineLeft,
  AiOutlineRight,
} from 'react-icons/ai';
import styles from './Pagination.module.css';

const Pagination = ({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  siblingCount = 1,
}) => {
  const generatePageNumbers = () => {
    const pages = [];
    const leftSiblingIndex = Math.max(
      currentPage - siblingCount,
      1
    );
    const rightSiblingIndex = Math.min(
      currentPage + siblingCount,
      totalPages
    );

    const shouldShowLeftDots =
      leftSiblingIndex > 2;
    const shouldShowRightDots =
      rightSiblingIndex < totalPages - 1;

    if (totalPages <= 1) {
      return pages;
    }

    // Add first page
    pages.push(1);

    // Add left dots
    if (shouldShowLeftDots) {
      pages.push('...');
    } else if (leftSiblingIndex > 1) {
      for (let i = 2; i < leftSiblingIndex; i++) {
        pages.push(i);
      }
    }

    // Add sibling pages
    for (let i = leftSiblingIndex; i <= rightSiblingIndex; i++) {
      pages.push(i);
    }

    // Add right dots
    if (shouldShowRightDots) {
      pages.push('...');
    } else if (rightSiblingIndex < totalPages - 1) {
      for (let i = rightSiblingIndex + 1; i < totalPages; i++) {
        pages.push(i);
      }
    }

    // Add last page
    if (rightSiblingIndex < totalPages) {
      pages.push(totalPages);
    }

    return pages;
  };

  const pages = generatePageNumbers();

  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav className={styles.pagination}>
      <button
        className={styles.button}
        onClick={handlePrevious}
        disabled={currentPage === 1}
        aria-label="الصفحة السابقة"
      >
        <AiOutlineLeft />
        <span>السابق</span>
      </button>

      <div className={styles.pages}>
        {pages.map((page, index) =>
          page === '...' ? (
            <span key={`dots-${index}`} className={styles.dots}>
              ...
            </span>
          ) : (
            <button
              key={page}
              className={`${styles.page} ${
                page === currentPage ? styles.active : ''
              }`}
              onClick={() => onPageChange(page)}
              aria-label={`الصفحة ${page}`}
              aria-current={
                page === currentPage ? 'page' : undefined
              }
            >
              {page}
            </button>
          )
        )}
      </div>

      <button
        className={styles.button}
        onClick={handleNext}
        disabled={currentPage === totalPages}
        aria-label="الصفحة التالية"
      >
        <span>التالي</span>
        <AiOutlineRight />
      </button>
    </nav>
  );
};

Pagination.propTypes = {
  currentPage: PropTypes.number,
  totalPages: PropTypes.number,
  onPageChange: PropTypes.func.isRequired,
  siblingCount: PropTypes.number,
};

export default Pagination;
