import TransactionTableHeader from "./TransactionTableHeader";
import TransactionRow from "./TransactionRow";

import "./TransactionTable.css";

function TransactionTable({ transactions, children }) {
  return (
    <section className="transaction-table-container">
      <div className="transaction-table-scroll">
        <table className="transaction-table">
          <TransactionTableHeader />

          <tbody>
            {transactions.map((transaction) => (
              <TransactionRow key={transaction.id} transaction={transaction} />
            ))}

            {transactions.length === 0 && (
              <tr>
                <td colSpan={7} className="transaction-empty">
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {children}
    </section>
  );
}

export default TransactionTable;
