import { ChevronLeft, ChevronRight } from "lucide-react";
import "./Pagination.css";

function Pagination({ currentPage, totalItems, itemsPerPage, onPageChange }) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const startIndex = itemsPerPage * (currentPage - 1);
  const endIndex = itemsPerPage * currentPage - 1;

  const pageNumbers = [];

  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="pagination">
      <p className="pagination-info">
        {totalItems === 0
          ? "Showing 0 of 0 transactions"
          : `Showing ${startIndex + 1}–${Math.min(
              endIndex + 1,
              totalItems,
            )} of ${totalItems} transactions`}
      </p>

      <div className="pagination-controls">
        <button
          className="page-number"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft size={18} />
        </button>

        {pageNumbers.map((page) => (
          <button
            key={page}
            className={`page-number ${
              currentPage === page ? "current-page" : ""
            }`}
            onClick={() => onPageChange(page)}
            aria-current={currentPage === page ? "page" : undefined}
          >
            {page}
          </button>
        ))}

        <button
          className="page-number"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          aria-label="Next page"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

export default Pagination;
