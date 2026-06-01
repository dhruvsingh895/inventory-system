import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Customers from "./pages/Customers";
import Orders from "./pages/Orders";
import OrderDetail from "./pages/OrderDetail";
import { LayoutDashboard, Package, Users, ShoppingCart, Menu, X } from "lucide-react";
import { useState } from "react";
import "./index.css";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/products", label: "Products", icon: Package },
  { to: "/customers", label: "Customers", icon: Users },
  { to: "/orders", label: "Orders", icon: ShoppingCart },
];

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#1a1d2e",
            color: "#e8eaf6",
            border: "1px solid #252840",
            fontSize: "13px",
          },
        }}
      />
      <div className="app-layout">
        <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
          <div className="sidebar-header">
            <div className="logo">
              <div className="logo-icon">IN</div>
              <span className="logo-text">InvMS</span>
            </div>
            <button className="close-btn" onClick={() => setSidebarOpen(false)}>
              <X size={18} />
            </button>
          </div>

          <div style={{ padding: "8px 0", flex: 1 }}>
            <div className="sidebar-section">Main menu</div>
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon size={16} />
                {label}
              </NavLink>
            ))}
          </div>

          <div className="sidebar-footer">
            Inventory Management v1.0
          </div>
        </aside>

        <div className="main-area">
          <header className="top-bar">
            <div className="top-bar-left">
              <button className="menu-btn" onClick={() => setSidebarOpen(true)}>
                <Menu size={20} />
              </button>
              <span className="breadcrumb">
                <span>InvMS</span>
              </span>
            </div>
            <div className="top-bar-right">
              <div className="live-badge">
                <div className="live-dot" />
                Live
              </div>
            </div>
          </header>

          <main className="content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/products" element={<Products />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/orders/:id" element={<OrderDetail />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}