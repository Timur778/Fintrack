import Analytics from "./pages/Analytics";
import Budget from "./pages/Budget";
import CurrencyConverter from "./pages/CurrencyConverter";
import Dashboard from "./pages/Dashboard";
import Forecast from "./pages/Forecast";
import Settings from "./pages/Settings";
import Transactions from "./pages/Transactions";
import AppLayout from "./components/AppLayout";
import { Routes, Route } from "react-router";

function App() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="budget" element={<Budget />} />
        <Route path="currency-converter" element={<CurrencyConverter />} />
        <Route path="forecast" element={<Forecast />} />
        <Route path="transactions" element={<Transactions />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

export default App;
