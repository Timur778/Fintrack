function SidebarBrand() {
  return (
    <div className="sidebar-brand">
      <svg
        className="sidebar-logo"
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
      >
        <rect width="40" height="40" rx="11" fill="#075D43" />

        <path
          d="M9 29V23 M20 29V17 M31 29V10"
          stroke="white"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>

      <span className="sidebar-brand-name">FinTrack</span>
    </div>
  );
}

export default SidebarBrand;
