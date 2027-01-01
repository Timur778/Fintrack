import { ArrowDown, ArrowUp, Coins } from "lucide-react";

import StatCard from "../common/StatCard";

function TransactionStats({ transactions }) {
  function formatMonth(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");

    return `${year}-${month}`;
  }

  const now = new Date();

  const currentMonth = formatMonth(now);
  const previousMonth = formatMonth(
    new Date(now.getFullYear(), now.getMonth() - 1, 1),
  );

  const hasCurrentMonthTransactions = transactions.some((transaction) => {
    return transaction.date.startsWith(currentMonth);
  });

  function calculateTotal(month, type) {
    return transactions.reduce((acc, item) => {
      if (item.date.startsWith(month) && item.type === type) {
        return acc + item.amount;
      }

      return acc;
    }, 0);
  }

  function calculatePercentageChange(current, previous) {
    if (!hasCurrentMonthTransactions || previous === 0) {
      return null;
    }

    return ((current - previous) / Math.abs(previous)) * 100;
  }

  const currentMonthIncome = calculateTotal(currentMonth, "income");

  const previousMonthIncome = calculateTotal(previousMonth, "income");

  const incomeChange = calculatePercentageChange(
    currentMonthIncome,
    previousMonthIncome,
  );

  const currentMonthExpense = calculateTotal(currentMonth, "expense");
  const previousMonthExpense = calculateTotal(previousMonth, "expense");

  const expenseChange = calculatePercentageChange(
    currentMonthExpense,
    previousMonthExpense,
  );

  const currentMonthNetCashFlow = currentMonthIncome - currentMonthExpense;
  const prevMonthNetCashFlow = previousMonthIncome - previousMonthExpense;
  const netCashFlowChange = calculatePercentageChange(
    currentMonthNetCashFlow,
    prevMonthNetCashFlow,
  );

  return (
    <section className="transaction-stats">
      <StatCard
        title="Total Income"
        amount={currentMonthIncome}
        icon={ArrowDown}
        variant="income"
        change={incomeChange}
      />

      <StatCard
        title="Total Expenses"
        amount={currentMonthExpense}
        icon={ArrowUp}
        variant="expense"
        change={expenseChange}
      />

      <StatCard
        title="Net Cash Flow"
        amount={currentMonthNetCashFlow}
        icon={Coins}
        variant="neutral"
        change={netCashFlowChange}
      />
    </section>
  );
}

export default TransactionStats;
