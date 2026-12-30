import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Plus } from "lucide-react";

import "./TransactionForm.css";

function TransactionForm({ onSubmit, onCancel, today }) {
  const [formData, setFormData] = useState({
    description: "",
    category: "",
    type: "expense",
    date: today,
    amount: "",
  });

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !formData.description.trim() ||
      !formData.category ||
      Number(formData.amount) <= 0 ||
      !formData.date ||
      formData.date > today
    ) {
      return;
    }

    onSubmit({
      ...formData,
      description: formData.description.trim(),
      amount: Number(formData.amount),
    });
  }

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Transaction type</label>

        <div className="transaction-type-options">
          <button
            type="button"
            className={`type-option income ${
              formData.type === "income" ? "selected" : ""
            }`}
            aria-pressed={formData.type === "income"}
            onClick={() => setFormData({ ...formData, type: "income" })}
          >
            <ArrowDownLeft size={20} />
            Income
          </button>

          <button
            type="button"
            className={`type-option expense ${
              formData.type === "expense" ? "selected" : ""
            }`}
            aria-pressed={formData.type === "expense"}
            onClick={() => setFormData({ ...formData, type: "expense" })}
          >
            <ArrowUpRight size={20} />
            Expense
          </button>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>

        <input
          id="description"
          type="text"
          placeholder="e.g. Groceries - Coles"
          value={formData.description}
          onChange={(e) =>
            setFormData({
              ...formData,
              description: e.target.value,
            })
          }
          maxLength={100}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="amount">Amount (AUD)</label>

        <input
          id="amount"
          type="number"
          placeholder="0.00"
          min="0.01"
          step="0.01"
          value={formData.amount}
          onChange={(e) =>
            setFormData({
              ...formData,
              amount: e.target.value,
            })
          }
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="category">Category</label>

          <select
            id="category"
            value={formData.category}
            onChange={(e) =>
              setFormData({
                ...formData,
                category: e.target.value,
              })
            }
            required
          >
            <option value="">Select category</option>
            <option value="salary">Salary</option>
            <option value="food">Food</option>
            <option value="transport">Transport</option>
            <option value="shopping">Shopping</option>
            <option value="rent">Rent</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="date">Date</label>

          <input
            id="date"
            type="date"
            max={today}
            value={formData.date}
            onChange={(e) =>
              setFormData({
                ...formData,
                date: e.target.value,
              })
            }
            required
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="button" className="secondary-button" onClick={onCancel}>
          Cancel
        </button>

        <button type="submit" className="primary-button">
          <Plus size={18} />
          Add Transaction
        </button>
      </div>
    </form>
  );
}

export default TransactionForm;
