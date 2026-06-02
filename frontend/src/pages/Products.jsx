import { useEffect, useState, useCallback } from "react";
import api from "../utils/api";
import toast from "react-hot-toast";
import "./Products.css";

const EMPTY = { name: "", category: "", price: "", stock: "" };

export default function Products() {
  const [rows,     setRows]     = useState([]);
  const [form,     setForm]     = useState(EMPTY);
  const [editId,   setEditId]   = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [search,   setSearch]   = useState("");

  const load = useCallback(() => {
    api.get("/products").then(r => setRows(r.data)).catch(() => toast.error("Failed to load products"));
  }, []);

  // Load on mount + auto-refresh every 4 seconds so MySQL changes reflect live
  useEffect(() => {
    load();
    const t = setInterval(load, 4000);
    return () => clearInterval(t);
  }, [load]);

  const openInsert = () => { setForm(EMPTY); setEditId(null); setShowForm(true); };
  const openEdit   = r  => { setForm({ name: r.name, category: r.category||"", price: r.price, stock: r.stock }); setEditId(r.id); setShowForm(true); };
  const cancel     = () => { setShowForm(false); setEditId(null); };

  const submit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editId) {
        await api.put(`/products/${editId}`, form);
        toast.success("Record updated in MySQL ✓");
      } else {
        await api.post("/products", form);
        toast.success("Record inserted into MySQL ✓");
      }
      cancel();
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Operation failed");
    } finally {
      setLoading(false);
    }
  };

  const del = async id => {
    if (!window.confirm(`Delete product #${id} from MySQL?`)) return;
    try {
      await api.delete(`/products/${id}`);
      toast.success("Deleted from MySQL ✓");
      load();
    } catch { toast.error("Delete failed"); }
  };

  const filtered = rows.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    (r.category || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="page-header">
        <h2>SQL Manager</h2>
        <p>Every change here is instantly written to MySQL — INSERT · UPDATE · DELETE</p>
      </div>

      {/* Form */}
      {showForm && (
        <div className="card" style={{marginBottom:24,animation:"fadeUp .25s ease"}}>
          <h3 style={{marginBottom:18,fontSize:"1rem"}}>
            {editId ? `✏️ Edit Record #${editId}` : "➕ Insert New Record"}
          </h3>
          <form className="prod-form" onSubmit={submit}>
            <label>Product Name *<input name="name" value={form.name} onChange={e=>setForm(p=>({...p,name:e.target.value}))} required placeholder="e.g. Gaming Keyboard" /></label>
            <label>Category<input name="category" value={form.category} onChange={e=>setForm(p=>({...p,category:e.target.value}))} placeholder="e.g. Electronics" /></label>
            <label>Price ($)<input type="number" step="0.01" min="0" value={form.price} onChange={e=>setForm(p=>({...p,price:e.target.value}))} placeholder="0.00" /></label>
            <label>Stock<input type="number" min="0" value={form.stock} onChange={e=>setForm(p=>({...p,stock:e.target.value}))} placeholder="0" /></label>
            <div className="form-btns">
              <button className="btn btn-primary" type="submit" disabled={loading}>
                {loading ? <span className="spinner"/> : editId ? "Update in MySQL" : "Insert into MySQL"}
              </button>
              <button className="btn btn-ghost" type="button" onClick={cancel}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Toolbar */}
      <div className="prod-toolbar">
        <input className="search-box" placeholder="🔍 Search by name or category…" value={search} onChange={e=>setSearch(e.target.value)} />
        <span style={{color:"var(--muted)",fontSize:13}}>{filtered.length} records</span>
        {!showForm && <button className="btn btn-primary" onClick={openInsert}>+ Insert</button>}
      </div>

      {/* Table */}
      <div className="card tbl-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th><th>Name</th><th>Category</th>
              <th>Price</th><th>Stock</th><th>Created</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0
              ? <tr><td colSpan={7} style={{textAlign:"center",color:"var(--muted)",padding:24}}>No records found</td></tr>
              : filtered.map(r => (
                <tr key={r.id}>
                  <td style={{color:"var(--muted)",fontFamily:"monospace",fontSize:12}}>#{r.id}</td>
                  <td style={{fontWeight:500}}>{r.name}</td>
                  <td>{r.category || <span style={{color:"var(--muted)"}}>—</span>}</td>
                  <td>${Number(r.price).toFixed(2)}</td>
                  <td>
                    <span className={`badge ${r.stock<20?"badge-red":r.stock<50?"badge-yellow":"badge-green"}`}>
                      {r.stock}
                    </span>
                  </td>
                  <td style={{color:"var(--muted)",fontSize:12}}>{new Date(r.created_at).toLocaleDateString()}</td>
                  <td>
                    <div style={{display:"flex",gap:6}}>
                      <button className="btn btn-ghost btn-sm" onClick={()=>openEdit(r)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={()=>del(r.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}
