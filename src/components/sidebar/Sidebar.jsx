import { X } from "lucide-react";
import SidebarBrand from "./SidebarBrand";
import SidebarNav from "./SidebarNav";
import SidebarOverview from "./SidebarOverview";

import "./Sidebar.css";

function Sidebar({ isOpen, onClose }) {
  return (
    <aside
      id="app-sidebar"
      className={`sidebar ${isOpen ? "sidebar-open" : ""}`}
    >
      <button
        className="sidebar-close"
        onClick={onClose}
        aria-label="Close navigation"
      >
        <X size={22} />
      </button>

      <SidebarBrand />
      <SidebarNav onNavigate={onClose} />
      <SidebarOverview />
    </aside>
  );
}

export default Sidebar;
