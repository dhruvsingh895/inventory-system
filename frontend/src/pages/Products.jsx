import { useEffect, useState } from "react";
import { getProducts, createProduct, updateProduct, deleteProduct } from "../api";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2, Package, X } from "lucide-react";

const empty = { name: "", sku: "", price: "", quantity: "" };

const getAvatarColor = (name) => {
  const colors = [
    { bg: "rgba(108,99,255,0.15)", color: "#a78bfa" },
    { bg: "rgba(76,175,130,0.15)", color: "#4caf82" },
    { bg: "rgba(240,165,0,0.15)", color: "#f0a500" },
    { bg: "rgba(239,83,80,0.15)", color: "#ef5350" },
  ];
  return colors[name?.charCodeAt(0) % colors.length];
};

export default function Products() {
  const [products, setProducts] = useState([]);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);

  const load = () => getProducts().then(r => setProducts(r.data));
  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing(null); setForm(empty); setModal(true); };
  const openEdit = (p) => {
    setEditing(p.id);
    setForm({ name: p.name, sku: p.sku, price: p.price, quantity: p.quantity });
    setModal(true);
  };

  const submit = async () => {
    const payload = { ...form, price: parseFloat(form.price), quantity: parseInt(form.quantity) };
    try {
      if (editing) { await updateProduct(editing, payload); toast.success("Product updated"); }
      else { await createProduct(payload); toast.success("Product created"); }
      setModal(false); load();
    } catch (e) { toast.error(e.response?.data?.detail || "Error"); }
  };

  const remove = async (id) => {
    if (!confirm("Delete this product?")) return;
    try { await deleteProduct(id); toast.success("Product deleted"); load(); }
    catch (e) { toast.error(e.response?.data?.detail || "Error"); }
  };

  const getStockBadge = (qty) => {
    if (qty === 0) return <span className="badge badge-danger">Out of stock</span>;
    if (qty <= 5) return <span className="badge badge-danger">{qty} left</span>;
    if (qty <= 20) return <span className="badge badge-warning">{qty} units</span>;
    return <span className="badge badge-success">{qty} units</span>;
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <h2>Products</h2>
          <p style={{ fontSize: "13px", color: "var(--muted)", marginTop: "3px" }}>
            {products.length} items in catalog
          </p>
        </div>
        <button className="btn btn-primary" onClick={openCreate}>
          <Plus size={14} /> Add Product
        </button>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th style={{ width: 40 }}></th>
                <th>Product</th>
                <th>SKU</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 && (
                <tr>
                  <td colSpan={6}>
                    <div className="empty">
                      <div className="empty-icon"><Package size={32} opacity={0.3} /></div>
                      No products yet — add your first product
                    </div>
                  </td>
                </tr>
              )}
              {products.map(p => {
                const clr = getAvatarColor(p.name);
                return (
                  <tr key={p.id}>
                    <td>
                      <div className="avatar" style={{ background: clr.bg, color: clr.color }}>
                        {p.name.slice(0, 2).toUpperCase()}
                      </div>
                    </td>
                    <td>
                      <div className="td-main">{p.name}</div>
                    </td>
                    <td>
                      <code style={{ fontSize: "12px", color: "var(--faint)", background: "var(--surface)", padding: "2px 6px", borderRadius: "4px" }}>
                        {p.sku}
                      </code>
                    </td>
                    <td>
                      <span style={{ fontWeight: 700, color: "var(--text)" }}>${p.price.toFixed(2)}</span>
                    </td>
                    <td>{getStockBadge(p.quantity)}</td>
                    <td>
                      <div style={{ display: "flex", gap: "6px" }}>
                        <button className="btn btn-sm btn-icon-edit" onClick={() => openEdit(p)}>
                          <Pencil size={12} />
                        </button>
                        <button className="btn btn-sm btn-danger-ghost" onClick={() => remove(p.id)}>
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <div className="modal-backdrop" onClick={() => setModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editing ? "Edit Product" : "Add New Product"}</h3>
              <button className="btn btn-ghost btn-sm" onClick={() => setModal(false)}>
                <X size={14} />
              </button>
            </div>
            <div className="form-grid">
              {[
                ["name", "Product Name", "text", "e.g. MacBook Pro"],
                ["sku", "SKU Code", "text", "e.g. SKU-001"],
                ["price", "Price ($)", "number", "0.00"],
                ["quantity", "Quantity", "number", "0"],
              ].map(([key, label, type, placeholder]) => (
                <div className="form-group" key={key}>
                  <label>{label}</label>
                  <input
                    type={type}
                    placeholder={placeholder}
                    value={form[key]}
                    onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                  />
                </div>
              ))}
            </div>
            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={() => setModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={submit}>
                {editing ? "Update Product" : "Create Product"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}