// utils/pagination.js

/**
 * Untuk Pagination Per-Page (UI Component)
 * Menghasilkan array angka/label untuk pagination bar
 */
export const generatePagination = (currentPage, totalPages) => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  if (currentPage <= 3) {
    return [1, 2, 3, "...", totalPages - 1, totalPages];
  }

  if (currentPage >= totalPages - 2) {
    return [1, 2, "...", totalPages - 2, totalPages - 1, totalPages];
  }

  return [
    1,
    "...",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "...",
    totalPages,
  ];
};

/**
 * Untuk Infinite Scroll / Load More
 * Menentukan apakah masih ada halaman selanjutnya
 */
export const getPaginationStatus = (currentPage, totalPages) => {
  const hasMore = currentPage < totalPages;
  const nextPage = hasMore ? currentPage + 1 : null;
  const prevPage = currentPage > 1 ? currentPage - 1 : null;

  return {
    hasMore,
    nextPage,
    prevPage,
    isFirstPage: currentPage === 1,
    isLastPage: currentPage === totalPages,
  };
};

/**
 * Helper untuk menghitung total halaman dari total data
 */
export const calculateTotalPages = (totalItems, limit) => {
  return Math.ceil(totalItems / limit);
};
