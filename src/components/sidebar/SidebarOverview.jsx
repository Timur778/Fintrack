import { CalendarDays, ArrowDownLeft, ArrowUpRight } from "lucide-react";

function SidebarOverview() {
  const income = 4000;
  const expenses = 2500;

  const spentPercentage = (expenses / income) * 100;

  return (
    <div className="sidebar-overview">
      <div className="overview-heading">
        <span>This month</span>
        <CalendarDays size={16} />
      </div>

      <div className="overview-income">
        <span>+${income.toLocaleString()}</span>
        <ArrowDownLeft size={18} />
      </div>

      <div className="overview-expenses">
        <span>-${expenses.toLocaleString()}</span>
        <ArrowUpRight size={18} />
      </div>

      <div className="overview-progress">
        <div
          className="overview-progress-fill"
          style={{
            width: `${Math.min(spentPercentage, 100)}%`,
          }}
        />
      </div>

      <p className="overview-description">
        {spentPercentage.toFixed(1)}% of income spent
      </p>
    </div>
  );
}

export default SidebarOverview;
