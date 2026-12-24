import { Icons } from '@/utils/Icons';
import React, { useMemo } from 'react';

interface PaginationTwoProps {
  totalItems: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

const PaginationTwo: React.FC<PaginationTwoProps> = ({
  totalItems,
  currentPage,
  pageSize,
  onPageChange,
}) => {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  const pages = useMemo(() => {
    const pageNumbers: (number | string)[] = [];

    if (totalPages <= 3) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      pageNumbers.push(1);

      if (currentPage > 3) {
        pageNumbers.push('...');
      }

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        pageNumbers.push(i);
      }

      if (currentPage < totalPages - 2) {
        pageNumbers.push('...');
      }

      pageNumbers.push(totalPages);
    }

    return pageNumbers;
  }, [totalPages, currentPage]);

  return (
    <>
      <div className="flex items-center text-[#898989] gap-x-0.5 sm:gap-x-3 ">
        {pages.map((page, index) =>
          page === '...' ? (
            <span key={index} className="text-sm">
              ...
            </span>
          ) : (
            <button
              key={index}
              onClick={() => onPageChange(Number(page))}
              className={`h-[28px] min-w-[28px] md:h-[32px] md:w-[32px] rounded-[4px] flex items-center justify-center text-sm ${
                currentPage === page
                  ? 'bg-icon-gradient border border-white text-white'
                  : ' text-[#898989]'
              }`}
            >
              {page}
            </button>
          )
        )}
      </div>
      <div className="flex gap-1 sm:gap-3">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="h-[28px] md:h-[36px] border border-white rounded-[4px] disabled:opacity-40 px-1.5 md:px-3 flex items-center gap-2"
        >
          <Icons.previous className="h-3.5 w-3.5 text-[ " />{' '}
          <span className="max-md:hidden">Previous</span>
        </button>
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="h-[28px] md:h-[36px] border border-white rounded-[4px] disabled:opacity-40 px-1.5 md:px-3 flex items-center gap-2"
        >
          <span className="max-md:hidden">Next</span>
          <Icons.next className="h-3.5 w-3.5 text-[" />
        </button>
      </div>
    </>
  );
};

export default PaginationTwo;
