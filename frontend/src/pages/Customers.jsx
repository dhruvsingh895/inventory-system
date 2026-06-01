import { useEffect, useState } from "react";
import { getCustomers, createCustomer, deleteCustomer } from "../api";
import toast from "react-hot-toast";
import { Plus, Trash2, Users, X, Mail, Phone } from "lucide-react";

const empty = { full_name: "", email: "", phone: "" };

const getInitials = (name) => name ? name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase() : "??";
const getColor = (name) => {
  const colors = [
    { bg: "rgba(108,99,255,0.15)", color: "#a78bfa" },
    { bg: "rgba(76,175,130,0.15)", color: "#4caf82" },
    { bg: "rgba(240,165,0,0.15)", color: "#f0a500" },
    { bg: "rgba(239,83,80,0.15)", color: "#ef5350" },
  ];
  return colors[(name?.charCodeAt(0) || 0) % colors.length];
};

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(empty);

  const load = () => getCustomers().then(r => setCustomers(r.data));
  useEffect(() => { load(); }, []);

  const submit = async () => {
    try { await createCustomer(form); toast.success("Customer added"); setModal(false); load(); }
    catch (e) { toast.error(e.response?.data?.detail || "Error"); }
  };

  const remove = async (id) => {
    if (!confirm("Delete this customer?")) return;
    try { await deleteCustomer(id); toast.success("Customer deleted"); load(); }
    catch (e) { toast.error(e.response?.data?.detail || "Error"); }
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <h2>Customers</h2>
          <p style={{ fontSize: "13px", color: "var(--muted)", marginTop: "3px" }}>
            {customers.length} registered customers
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => { setForm(empty); setModal(true); }}>
          <Plus size={14} /> Add Customer
        </button>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th style={{ width: 40 }}></th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.length === 0 && (
                <tr><td colSpan={6}>
                  <div className="empty">
                    <div className="empty-icon"><Users size={32} opacity={0.3} /></div>
                    No customers yet — add your first customer
                  </div>
                </td></tr>
              )}
              {customers.map(c => {
                const clr = getColor(c.full_name);
                return (
                  <tr key={c.id}>
                    <td>
                      <div className="avatar" style={{ background: clr.bg, color: clr.color, width: 34, height: 34, borderRadius: "50%" }}>
                        {getInitials(c.full_name)}
                      </div>
                    </td>
                    <td><div className="td-main">{c.full_name}</div></td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--muted)", fontSize: "12px" }}>
                        <Mail size={12} />{c.email}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--muted)", fontSize: "12px" }}>
                        <Phone size={12} />{c.phone}
                      </div>
                    </td>
                    <td style={{ color: "var(--faint)", fontSize: "12px" }}>
                      {new Date(c.created_at).toLocaleDateString()}
                    </td>
                    <td>
                      <button className="btn btn-sm btn-danger-ghost" onClick={() => remove(c.id)}>
                        <Trash2 size={12} />
                      </button>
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
              <h3>Add New Customer</h3>
              <button className="btn btn-ghost btn-sm" onClick={() => setModal(false)}><X size={14} /></button>
            </div>
            <div className="form-grid">
              {[
                ["full_name", "Full Name", "text", "John Doe"],
                ["email", "Email Address", "email", "john@example.com"],
                ["phone", "Phone Number", "text", "+1 234 567 8900"],
              ].map(([key, label, type, placeholder]) => (
                <div className="form-group" key={key}>
                  <label>{label}</label>
                  <input type={type} placeholder={placeholder} value={form[key]}
                    onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
                </div>
              ))}
            </div>
            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={() => setModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={submit}>Create Customer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}