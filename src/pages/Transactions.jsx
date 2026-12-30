import { useState } from "react";
import { Plus } from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import Pagination from "../components/common/Pagination";

import TransactionStats from "../components/transactions/TransactionStats";
import TransactionFilters from "../components/transactions/TransactionFilters";
import TransactionTable from "../components/transactions/TransactionTable";

import mockTransactions from "../data/mockTransactions";

import "./Transactions.css";

import Modal from "../components/common/Modal";
import TransactionForm from "../components/transactions/TransactionForm";

function Transactions() {
  const [transactions, setTransactions] = useState(mockTransactions);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    search: "",
    type: "all",
    category: "all",
    month: "all",
    sort: "date-desc",
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  const now = new Date();

  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
    2,
    "0",
  )}-${String(now.getDate()).padStart(2, "0")}`;

  const itemsPerPage = 10;
  const startIndex = itemsPerPage * (currentPage - 1);
  const endIndex = itemsPerPage * currentPage - 1;
  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      !filters.search ||
      transaction.description
        ?.toLowerCase()
        .includes(filters.search.toLowerCase());
    const matchesType =
      filters.type === "all" || transaction.type === filters.type;
    const matchesCategory =
      filters.category === "all" || transaction.category === filters.category;
    const matchesMonth =
      filters.month === "all" || transaction.date.startsWith(filters.month);

    return matchesSearch && matchesType && matchesCategory && matchesMonth;
  });

  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    if (filters.sort === "date-desc") return b.date.localeCompare(a.date);
    if (filters.sort === "date-asc") return a.date.localeCompare(b.date);
    if (filters.sort === "amount-desc") return b.amount - a.amount;
    if (filters.sort === "amount-asc") return a.amount - b.amount;

    return 0;
  });

  const paginatedTransactions = sortedTransactions.slice(
    startIndex,
    endIndex + 1,
  );

  function handlePageChange(page) {
    setCurrentPage(page);
  }

  function handleFiltersChange(updatedFilters) {
    setFilters(updatedFilters);
    setCurrentPage(1);
  }

  function handleAddTransaction(transactionData) {
    const newTransaction = {
      id: crypto.randomUUID(),
      description: transactionData.description,
      category: transactionData.category,
      type: transactionData.type,
      date: transactionData.date,
      amount: transactionData.amount,
    };

    setTransactions((prevTransactions) => [
      ...prevTransactions,
      newTransaction,
    ]);
    setCurrentPage(1);
    setIsModalOpen(false);
  }

  return (
    <div className="transactions-page">
      <PageHeader
        title="Transactions"
        description="Manage your income, expenses and financial activity."
      >
        <button
          className="primary-button"
          type="button"
          onClick={() => setIsModalOpen(true)}
        >
          <Plus size={20} />
          Add Transaction
        </button>
      </PageHeader>

      <TransactionStats transactions={transactions} />

      <TransactionFilters
        filters={filters}
        onFiltersChange={handleFiltersChange}
      />

      <TransactionTable transactions={paginatedTransactions}>
        <Pagination
          currentPage={currentPage}
          totalItems={filteredTransactions.length}
          itemsPerPage={itemsPerPage}
          onPageChange={handlePageChange}
        />
      </TransactionTable>

      {isModalOpen && (
        <Modal
          title="Add Transaction"
          description="Record a new income or expense."
          onClose={() => setIsModalOpen(false)}
        >
          <TransactionForm
            today={today}
            onSubmit={handleAddTransaction}
            onCancel={() => setIsModalOpen(false)}
          />
        </Modal>
      )}
    </div>
  );
}

export default Transactions;
