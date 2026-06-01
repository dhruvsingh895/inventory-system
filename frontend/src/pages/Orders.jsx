import { useEffect, useState } from "react";
import { getOrders, getCustomers, getProducts, createOrder, deleteOrder } from "../api";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Plus, Trash2, Eye, X, ShoppingCart } from "lucide-react";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [modal, setModal] = useState(false);
  const [customerId, setCustomerId] = useState("");
  const [items, setItems] = useState([{ product_id: "", quantity: 1 }]);
  const navigate = useNavigate();

  const load = () => getOrders().then(r => setOrders(r.data));

  useEffect(() => {
    load();
    getCustomers().then(r => setCustomers(r.data));
    getProducts().then(r => setProducts(r.data));
  }, []);

  const addItem = () => setItems(i => [...i, { product_id: "", quantity: 1 }]);
  const removeItem = (idx) => setItems(i => i.filter((_, j) => j !== idx));
  const updateItem = (idx, field, value) =>
    setItems(i => i.map((item, j) => j === idx ? { ...item, [field]: value } : item));

  const getOrderTotal = () => {
    return items.reduce((sum, item) => {
      const p = products.find(p => p.id === parseInt(item.product_id));
      return sum + (p ? p.price * (parseInt(item.quantity) || 0) : 0);
    }, 0).toFixed(2);
  };

  const submit = async () => {
    if (!customerId) return toast.error("Select a customer");
    if (items.some(i => !i.product_id)) return toast.error("Select products for all items");
    try {
      await createOrder({
        customer_id: parseInt(customerId),
        items: items.map(i => ({ product_id: parseInt(i.product_id), quantity: parseInt(i.quantity) }))
      });
      toast.success("Order placed successfully");
      setModal(false); load();
    } catch (e) { toast.error(e.response?.data?.detail || "Error"); }
  };

  const remove = async (id) => {
    if (!confirm("Cancel this order?")) return;
    try { await deleteOrder(id); toast.success("Order cancelled"); load(); }
    catch (e) { toast.error(e.response?.data?.detail || "Error"); }
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <h2>Orders</h2>
          <p style={{ fontSize: "13px", color: "var(--muted)", marginTop: "3px" }}>
            {orders.length} total orders
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => {
          setCustomerId(""); setItems([{ product_id: "", quantity: 1 }]); setModal(true);
        }}>
          <Plus size={14} /> New Order
        </button>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 && (
                <tr><td colSpan={7}>
                  <div className="empty">
                    <div className="empty-icon"><ShoppingCart size={32} opacity={0.3} /></div>
                    No orders yet — create your first order
                  </div>
                </td></tr>
              )}
              {orders.map(o => (
                <tr key={o.id}>
                  <td>
                    <code style={{ fontSize: "12px", color: "var(--accent-light)", background: "rgba(108,99,255,0.1)", padding: "3px 8px", borderRadius: "4px" }}>
                      #ORD-{String(o.id).padStart(4, "0")}
                    </code>
                  </td>
                  <td>
                    <div className="td-main">
                      {customers.find(c => c.id === o.customer_id)?.full_name || `Customer #${o.customer_id}`}
                    </div>
                  </td>
                  <td style={{ color: "var(--muted)", fontSize: "12px" }}>
                    {o.items?.length || 0} item(s)
                  </td>
                  <td>
                    <span style={{ fontWeight: 700, color: "var(--text)", fontSize: "14px" }}>
                      ${o.total_amount.toFixed(2)}
                    </span>
                  </td>
                  <td><span className="badge badge-success">{o.status}</span></td>
                  <td style={{ color: "var(--faint)", fontSize: "12px" }}>
                    {new Date(o.created_at).toLocaleDateString()}
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: "6px" }}>
                      <button className="btn btn-sm btn-icon-edit" onClick={() => navigate(`/orders/${o.id}`)}>
                        <Eye size={12} />
                      </button>
                      <button className="btn btn-sm btn-danger-ghost" onClick={() => remove(o.id)}>
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <div className="modal-backdrop" onClick={() => setModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Create New Order</h3>
              <button className="btn btn-ghost btn-sm" onClick={() => setModal(false)}><X size={14} /></button>
            </div>

            <div className="form-group" style={{ marginBottom: "16px" }}>
              <label>Customer</label>
              <select value={customerId} onChange={e => setCustomerId(e.target.value)}>
                <option value="">Select a customer...</option>
                {customers.map(c => <option key={c.id} value={c.id}>{c.full_name}</option>)}
              </select>
            </div>

            <label style={{ fontSize: "11px", fontWeight: 600, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.4px" }}>
              Order Items
            </label>

            {items.map((item, idx) => (
              <div key={idx} style={{ display: "flex", gap: "8px", marginTop: "8px", alignItems: "center" }}>
                <select style={{ flex: 2 }} value={item.product_id} onChange={e => updateItem(idx, "product_id", e.target.value)}>
                  <option value="">Select product...</option>
                  {products.map(p => (
                    <option key={p.id} value={p.id}>{p.name} — ${p.price} (stock: {p.quantity})</option>
                  ))}
                </select>
                <input
                  style={{ width: "70px" }}
                  type="number" min="1"
                  value={item.quantity}
                  onChange={e => updateItem(idx, "quantity", e.target.value)}
                />
                {items.length > 1 && (
                  <button className="btn btn-sm btn-danger-ghost" onClick={() => removeItem(idx)}>
                    <X size={12} />
                  </button>
                )}
              </div>
            ))}

            <button
              className="btn btn-ghost btn-sm"
              style={{ marginTop: "10px", width: "100%", justifyContent: "center", borderStyle: "dashed" }}
              onClick={addItem}
            >
              <Plus size={12} /> Add Another Item
            </button>

            {parseFloat(getOrderTotal()) > 0 && (
              <div style={{
                marginTop: "16px", padding: "12px 16px",
                background: "var(--surface)", borderRadius: "8px",
                border: "1px solid var(--border)",
                display: "flex", justifyContent: "space-between"
              }}>
                <span style={{ fontSize: "13px", color: "var(--muted)" }}>Estimated Total</span>
                <span style={{ fontSize: "16px", fontWeight: 700, color: "var(--text)" }}>${getOrderTotal()}</span>
              </div>
            )}

            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={() => setModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={submit}>Place Order</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}