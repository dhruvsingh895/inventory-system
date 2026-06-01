import { useEffect, useState } from "react";
import { getDashboard } from "../api";
import { Package, Users, ShoppingCart, AlertTriangle, TrendingUp } from "lucide-react";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getDashboard().then(r => setStats(r.data));
  }, []);

  if (!stats) return (
    <div className="empty">
      <div className="empty-icon">📊</div>
      Loading dashboard...
    </div>
  );

  const statCards = [
    {
      label: "Total Products",
      value: stats.total_products,
      icon: Package,
      iconBg: "rgba(108,99,255,0.15)",
      iconColor: "#a78bfa",
      change: "Manage inventory",
      changeColor: "var(--muted)",
    },
    {
      label: "Total Customers",
      value: stats.total_customers,
      icon: Users,
      iconBg: "rgba(76,175,130,0.15)",
      iconColor: "#4caf82",
      change: "Active accounts",
      changeColor: "var(--success)",
    },
    {
      label: "Total Orders",
      value: stats.total_orders,
      icon: ShoppingCart,
      iconBg: "rgba(240,165,0,0.15)",
      iconColor: "#f0a500",
      change: "All time",
      changeColor: "var(--warning)",
    },
    {
      label: "Low Stock",
      value: stats.low_stock_products.length,
      icon: AlertTriangle,
      iconBg: "rgba(239,83,80,0.15)",
      iconColor: "#ef5350",
      change: stats.low_stock_products.length > 0 ? "Needs attention" : "All good",
      changeColor: stats.low_stock_products.length > 0 ? "var(--danger)" : "var(--success)",
    },
  ];

  return (
    <div>
      <div className="page-header">
        <h2>Dashboard</h2>
        <p>Welcome back — here's what's happening today</p>
      </div>

      <div className="stat-grid">
        {statCards.map(({ label, value, icon: Icon, iconBg, iconColor, change, changeColor }) => (
          <div className="stat-card" key={label}>
            <div className="stat-top">
              <div className="stat-label">{label}</div>
              <div className="stat-icon" style={{ background: iconBg }}>
                <Icon size={16} color={iconColor} />
              </div>
            </div>
            <div className="stat-value">{value}</div>
            <div className="stat-change" style={{ color: changeColor }}>
              <TrendingUp size={11} />
              {change}
            </div>
          </div>
        ))}
      </div>

      <div className="two-col">
        {/* Low stock table */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">⚠ Low stock products</span>
            <span className="badge badge-danger">{stats.low_stock_products.length} items</span>
          </div>
          {stats.low_stock_products.length === 0 ? (
            <div className="empty" style={{ padding: "28px" }}>
              <div style={{ fontSize: "24px", marginBottom: "8px" }}>✅</div>
              All products well stocked
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Stock</th>
                    <th>Price</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.low_stock_products.map(p => (
                    <tr key={p.id}>
                      <td>
                        <div className="td-main">{p.name}</div>
                        <div className="td-sub">{p.sku}</div>
                      </td>
                      <td>
                        <span className="badge badge-danger">{p.quantity} left</span>
                        <div className="stock-bar-wrap">
                          <div className="stock-bar-track">
                            <div
                              className="stock-bar-fill"
                              style={{
                                width: `${Math.min(p.quantity * 10, 100)}%`,
                                background: "#ef5350"
                              }}
                            />
                          </div>
                        </div>
                      </td>
                      <td style={{ color: "var(--text)", fontWeight: 600 }}>
                        ${p.price.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Quick stats */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">📈 Quick overview</span>
          </div>
          <div className="card-body">
            {[
              { label: "Products in catalog", value: stats.total_products, color: "#a78bfa" },
              { label: "Registered customers", value: stats.total_customers, color: "#4caf82" },
              { label: "Orders placed", value: stats.total_orders, color: "#f0a500" },
              { label: "Items need restocking", value: stats.low_stock_products.length, color: "#ef5350" },
            ].map(({ label, value, color }) => (
              <div key={label} style={{
                display: "flex", justifyContent: "space-between",
                alignItems: "center", padding: "12px 0",
                borderBottom: "1px solid var(--border)"
              }}>
                <span style={{ fontSize: "13px", color: "var(--muted)" }}>{label}</span>
                <span style={{ fontSize: "20px", fontWeight: 700, color }}>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}