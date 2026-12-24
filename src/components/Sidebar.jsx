import { NavLink } from "react-router";

const navigationItems = [
  {
    label: "Dashboard",
    path: "/",
  },
  {
    label: "Transactions",
    path: "transactions",
  },
  {
    label: "Budget",
    path: "budget",
  },
  {
    label: "Analytics",
    path: "analytics",
  },
  {
    label: "Forecast",
    path: "forecast",
  },
  {
    label: "Currency Converter",
    path: "currency-converter",
  },
  {
    label: "Settings",
    path: "settings",
  },
];

function Sidebar() {
  return (
    <nav className="sidebar">
      <ul>
        {navigationItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Sidebar;
