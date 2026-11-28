export const ADMIN_PAGE_SIZE = 10;

export interface PaginatedResult<T> {
  items: T[];
  currentPage: number;
  totalPages: number;
  totalItems: number;
  startIndex: number;
  endIndex: number;
}

/**
 * Slices an array into a bounded page of up to `pageSize` items (default 10),
 * clamping out-of-range page numbers safely.
 */
export function paginateItems<T>(
  items: T[],
  page: number,
  pageSize: number = ADMIN_PAGE_SIZE
): PaginatedResult<T> {
  const safePageSize = Math.max(1, Math.floor(pageSize));
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safePageSize));
  const currentPage = Math.min(Math.max(1, Math.floor(page || 1)), totalPages);

  if (totalItems === 0) {
    return {
      items: [],
      currentPage: 1,
      totalPages: 1,
      totalItems: 0,
      startIndex: 0,
      endIndex: 0,
    };
  }

  const offset = (currentPage - 1) * safePageSize;
  const sliced = items.slice(offset, offset + safePageSize);

  return {
    items: sliced,
    currentPage,
    totalPages,
    totalItems,
    startIndex: offset + 1,
    endIndex: offset + sliced.length,
  };
}

