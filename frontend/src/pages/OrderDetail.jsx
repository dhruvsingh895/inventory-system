import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getOrder } from "../api";
import { ArrowLeft, Package } from "lucide-react";

export default function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);

  useEffect(() => { getOrder(id).then(r => setOrder(r.data)); }, [id]);

  if (!order) return <div className="empty">Loading order...</div>;

  return (
    <div>
      <button className="btn btn-ghost" style={{ marginBottom: "20px" }} onClick={() => navigate("/orders")}>
        <ArrowLeft size={14} /> Back to Orders
      </button>

      <div className="page-header">
        <h2>Order #ORD-{String(order.id).padStart(4, "0")}</h2>
        <p>Placed on {new Date(order.created_at).toLocaleString()}</p>
      </div>

      <div className="two-col" style={{ marginBottom: "20px" }}>
        {[
          { label: "Customer ID", value: `#${order.customer_id}`, color: "var(--text)" },
          { label: "Status", value: order.status, color: "var(--success)" },
          { label: "Total Amount", value: `$${order.total_amount.toFixed(2)}`, color: "var(--accent-light)" },
          { label: "Items", value: `${order.items?.length || 0} item(s)`, color: "var(--text)" },
        ].map(({ label, value, color }) => (
          <div className="stat-card" key={label}>
            <div className="stat-label">{label}</div>
            <div style={{ fontSize: "20px", fontWeight: 700, color, marginTop: "8px" }}>{value}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <span className="card-title"><Package size={14} style={{ marginRight: 6, verticalAlign: -2 }} />Order Items</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Product ID</th>
                <th>Quantity</th>
                <th>Unit Price</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map(item => (
                <tr key={item.id}>
                  <td><code style={{ fontSize: "12px", color: "var(--accent-light)", background: "rgba(108,99,255,0.1)", padding: "3px 8px", borderRadius: "4px" }}>#{item.product_id}</code></td>
                  <td><span className="badge badge-info">{item.quantity}x</span></td>
                  <td style={{ color: "var(--muted)" }}>${item.unit_price.toFixed(2)}</td>
                  <td style={{ fontWeight: 700, color: "var(--text)" }}>${(item.quantity * item.unit_price).toFixed(2)}</td>
                </tr>
              ))}
              <tr>
                <td colSpan={3} style={{ textAlign: "right", fontWeight: 600, color: "var(--muted)", paddingTop: "16px" }}>Total</td>
                <td style={{ fontWeight: 800, fontSize: "16px", color: "var(--accent-light)", paddingTop: "16px" }}>${order.total_amount.toFixed(2)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}