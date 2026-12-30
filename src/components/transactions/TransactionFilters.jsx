import {
  Search,
  ArrowLeftRight,
  Tag,
  CalendarDays,
  ArrowDownUp,
} from "lucide-react";

import "./TransactionFilters.css";

function TransactionFilters({ filters, onFiltersChange }) {
  return (
    <section className="transaction-filters">
      <div className="filter-control filter-search">
        <Search size={19} />

        <input
          type="search"
          placeholder="Search transactions..."
          aria-label="Search transactions"
          value={filters.search}
          onChange={(e) =>
            onFiltersChange({
              ...filters,
              search: e.target.value,
            })
          }
        />
      </div>

      <div className="filter-control">
        <ArrowLeftRight size={19} />

        <select
          aria-label="Transaction type"
          value={filters.type}
          onChange={(e) =>
            onFiltersChange({
              ...filters,
              type: e.target.value,
            })
          }
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      <div className="filter-control">
        <Tag size={19} />

        <select
          aria-label="Transaction category"
          value={filters.category}
          onChange={(e) =>
            onFiltersChange({
              ...filters,
              category: e.target.value,
            })
          }
        >
          <option value="all">All Categories</option>
          <option value="salary">Salary</option>
          <option value="food">Food</option>
          <option value="transport">Transport</option>
          <option value="shopping">Shopping</option>
          <option value="rent">Rent</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className="filter-control">
        <CalendarDays size={19} />

        <select
          aria-label="Transaction month"
          value={filters.month}
          onChange={(e) =>
            onFiltersChange({
              ...filters,
              month: e.target.value,
            })
          }
        >
          <option value="all">All Months</option>
          <option value="2026-12">Dec 2026</option>
          <option value="2026-11">Nov 2026</option>
          <option value="2026-10">Oct 2026</option>
        </select>
      </div>

      <div className="filter-control">
        <ArrowDownUp size={19} />

        <select
          aria-label="Sort transactions"
          value={filters.sort}
          onChange={(e) =>
            onFiltersChange({
              ...filters,
              sort: e.target.value,
            })
          }
        >
          <option value="date-desc">Date (Newest)</option>
          <option value="date-asc">Date (Oldest)</option>
          <option value="amount-desc">Amount (Highest)</option>
          <option value="amount-asc">Amount (Lowest)</option>
        </select>
      </div>
    </section>
  );
}

export default TransactionFilters;
