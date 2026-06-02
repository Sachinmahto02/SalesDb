import { useEffect, useState, useCallback } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";
import "./Overview.css";

export default function Overview() {
  const { user } = useAuth();
  const [stats,    setStats]    = useState(null);
  const [activity, setActivity] = useState([]);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  const load = useCallback(() => {
    api.get("/dashboard/stats").then(r => setStats(r.data)).catch(console.error);
    api.get("/dashboard/activity").then(r => setActivity(r.data)).catch(console.error);
    setLastRefresh(new Date());
  }, []);

  // Load on mount and auto-refresh every 5 seconds
  useEffect(() => {
    load();
    const interval = setInterval(load, 5000);
    return () => clearInterval(interval);
  }, [load]);

  const fmt = n => n != null ? Number(n).toLocaleString() : "—";

  return (
    <div>
      <div className="page-header">
        <h2>Welcome, {user?.full_name || user?.username} 👋</h2>
        <p>Live database stats — auto-refreshes every 5 seconds &nbsp;
          <span className="refresh-time">Last: {lastRefresh.toLocaleTimeString()}</span>
          <button className="btn btn-ghost btn-sm" onClick={load} style={{marginLeft:10}}>↻ Refresh</button>
        </p>
      </div>

      <div className="stat-grid">
        {[
          { icon:"👥", label:"Total Users",      value: fmt(stats?.total_users),    color:"#6c63ff" },
          { icon:"📦", label:"Total Products",   value: fmt(stats?.total_products), color:"#3ecf8e" },
          { icon:"⚠️", label:"Low Stock Items",  value: fmt(stats?.low_stock),      color:"#f5a623" },
          { icon:"💰", label:"Inventory Value",  value: stats ? `$${fmt(Number(stats.total_value).toFixed(2))}` : "—", color:"#ff6584" },
        ].map(s => (
          <div key={s.label} className="stat-card" style={{"--c": s.color}}>
            <span className="stat-icon">{s.icon}</span>
            <div>
              <div className="stat-val">{s.value}</div>
              <div className="stat-lbl">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{marginTop:28}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <h3 style={{fontSize:"1rem"}}>Recent Activity Log</h3>
          <span style={{fontSize:12,color:"var(--muted)"}}>Latest 30 actions</span>
        </div>
        {activity.length === 0
          ? <p style={{color:"var(--muted)",fontSize:14}}>No activity yet. Log in and make changes to see them here.</p>
          : activity.map(a => (
            <div key={a.id} className="act-row">
              <span className="act-dot" />
              <div>
                <span className="act-action">{a.action}</span>
                <span className="act-meta">
                  {a.username} · {new Date(a.created_at).toLocaleString()}
                </span>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  );
}
