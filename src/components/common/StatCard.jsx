import { ArrowUp, ArrowDown, Minus } from "lucide-react";
import "./StatCard.css";

function StatCard({ title, amount, icon: Icon, variant = "neutral", change }) {
  const ChangeIcon = change > 0 ? ArrowUp : change < 0 ? ArrowDown : Minus;

  const isPositive = variant === "expense" ? change <= 0 : change >= 0;

  const formattedAmount = amount.toLocaleString("en-AU", {
    style: "currency",
    currency: "AUD",
  });

  return (
    <article className={`stat-card stat-card--${variant}`}>
      <div className="stat-card-main">
        <div className="stat-card-icon">
          <Icon size={28} strokeWidth={2} />
        </div>

        <div className="stat-card-info">
          <h2>{title}</h2>

          <p className="stat-card-amount">
            {variant === "neutral" && amount > 0 ? "+" : ""}
            {formattedAmount}
          </p>
        </div>
      </div>

      <div className="stat-card-comparison">
        {change === null ? (
          <>
            <span className="stat-card-change neutral">N/A</span>
            <span className="stat-card-period">No Comparison Available</span>
          </>
        ) : (
          <>
            <span
              className={`stat-card-change ${isPositive ? "positive" : "negative"}`}
            >
              <ChangeIcon size={14} />
              {change > 0 ? "+" : ""}
              {change.toFixed(1)}%
            </span>
            <span className="stat-card-period">vs. last month</span>
          </>
        )}
      </div>
    </article>
  );
}

export default StatCard;
