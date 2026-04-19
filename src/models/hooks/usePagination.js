import { useState } from 'react';

/**
 * usePagination Hook - إدارة الترقيم
 * يوفر حالة وعمليات للترقيم
 */
export function usePagination(initialPage = 1, pageSize = 10) {
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [totalPages, setTotalPages] = useState(1);

  const goToPage = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const setTotalPagesCount = (total) => {
    const pages = Math.ceil(total / pageSize);
    setTotalPages(pages > 0 ? pages : 1);
  };

  const reset = () => {
    setCurrentPage(initialPage);
    setTotalPages(1);
  };

  const hasNextPage = currentPage < totalPages;
  const hasPrevPage = currentPage > 1;

  return {
    currentPage,
    totalPages,
    pageSize,
    goToPage,
    nextPage,
    prevPage,
    setTotalPagesCount,
    reset,
    hasNextPage,
    hasPrevPage,
  };
}

export default usePagination;
