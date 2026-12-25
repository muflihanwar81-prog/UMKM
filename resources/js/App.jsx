import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import { ShoppingBag, ClipboardList, LayoutDashboard } from 'lucide-react';
import HomePage from './pages/HomePage';
import AdminPage from './pages/AdminPage';
import OrdersStaffPage from './pages/OrdersStaffPage';

const navClass = ({ isActive }) =>
  `inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition ${
    isActive
      ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30'
      : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
  }`;

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
            <NavLink to="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30">
                <ShoppingBag className="h-5 w-5" />
              </span>
              <span className="text-lg font-semibold tracking-tight text-white">WarungCloud</span>
            </NavLink>

            <nav className="flex items-center gap-1.5 sm:gap-2">
              <NavLink to="/" end className={navClass}>
                <ShoppingBag className="h-4 w-4" />
                <span className="hidden sm:inline">Storefront</span>
              </NavLink>
              <NavLink to="/staff/orders" className={navClass}>
                <ClipboardList className="h-4 w-4" />
                <span className="hidden sm:inline">Pesanan</span>
              </NavLink>
              <NavLink to="/admin" className={navClass}>
                <LayoutDashboard className="h-4 w-4" />
                <span className="hidden sm:inline">Admin</span>
              </NavLink>
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/staff/orders" element={<OrdersStaffPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
