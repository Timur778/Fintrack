import { NavLink } from "react-router";

import {
  House,
  ArrowLeftRight,
  Wallet,
  ChartNoAxesCombined,
  TrendingUp,
  Repeat,
  Settings,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", path: "/", icon: House },
  { label: "Transactions", path: "/transactions", icon: ArrowLeftRight },
  { label: "Budget", path: "/budget", icon: Wallet },
  { label: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
  { label: "Forecast", path: "/forecast", icon: TrendingUp },
  { label: "Currency Converter", path: "/currency-converter", icon: Repeat },
  { label: "Settings", path: "/settings", icon: Settings },
];

function SidebarNav({ onNavigate }) {
  return (
    <nav className="sidebar-nav">
      {navItems.map(({ label, path, icon: Icon }) => (
        <NavLink
          onClick={onNavigate}
          key={path}
          to={path}
          end={path === "/"}
          title={label}
          aria-label={label}
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "active" : ""}`
          }
        >
          <Icon size={20} strokeWidth={1.8} className="nav-icon" />
          <span className="sidebar-link-label">{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}

export default SidebarNav;
