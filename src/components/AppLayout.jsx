import Header from "./Header";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router";

function AppLayout() {
  return (
    <div>
      <Sidebar />
      <Header />
      <Outlet />
    </div>
  );
}

export default AppLayout;
