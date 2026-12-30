import {
  BriefcaseBusiness,
  ShoppingCart,
  House,
  Bus,
  ShoppingBag,
  Wallet,
  Pencil,
  Trash2,
} from "lucide-react";

const categoryIcons = {
  salary: BriefcaseBusiness,
  food: ShoppingCart,
  rent: House,
  transport: Bus,
  shopping: ShoppingBag,
  other: Wallet,
};

function TransactionRow({ transaction }) {
  const { id, description, category, type, date, amount } = transaction;

  const Icon = categoryIcons[category] || Wallet;

  const formattedAmount = amount.toLocaleString("en-AU", {
    style: "currency",
    currency: "AUD",
  });

  return (
    <tr className="transaction-row">
      <td>
        <input type="checkbox" aria-label={`Select ${description}`} disabled />
      </td>

      <td>
        <div className="transaction-description">
          <div className="transaction-icon">
            <Icon size={19} />
          </div>

          <span>{description}</span>
        </div>
      </td>

      <td>
        <span className="category-badge">{category}</span>
      </td>

      <td>
        <span className={`type-badge ${type}`}>{type}</span>
      </td>

      <td className="transaction-date">{date}</td>

      <td className={`transaction-amount ${type}`}>
        {type === "income" ? "+" : "-"}
        {formattedAmount}
      </td>

      <td>
        <div className="transaction-actions">
          <button
            className="transaction-edit"
            aria-label={`Edit transaction ${id}`}
            disabled
          >
            <Pencil size={17} />
          </button>

          <button
            className="transaction-delete"
            aria-label={`Delete transaction ${id}`}
            disabled
          >
            <Trash2 size={17} />
          </button>
        </div>
      </td>
    </tr>
  );
}

export default TransactionRow;
