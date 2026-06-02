import { useEffect, useState, useCallback } from "react";
import api from "../utils/api";

export default function Activity() {
  const [log, setLog] = useState([]);

  const load = useCallback(() => {
    api.get("/dashboard/activity").then(r => setLog(r.data)).catch(console.error);
  }, []);

  useEffect(() => {
    load();
    const t = setInterval(load, 5000);
    return () => clearInterval(t);
  }, [load]);

  return (
    <div>
      <div className="page-header">
        <h2>Activity Log</h2>
        <p>Every INSERT, UPDATE, DELETE, login — logged in MySQL · auto-refreshes every 5 seconds</p>
      </div>
      <div className="card tbl-wrap">
        <table>
          <thead>
            <tr><th>#</th><th>User</th><th>Action</th><th>Time</th></tr>
          </thead>
          <tbody>
            {log.length === 0
              ? <tr><td colSpan={4} style={{textAlign:"center",color:"var(--muted)",padding:24}}>No activity yet</td></tr>
              : log.map((a, i) => (
                <tr key={a.id}>
                  <td style={{color:"var(--muted)",fontFamily:"monospace",fontSize:12}}>{String(i+1).padStart(2,"0")}</td>
                  <td><span style={{background:"rgba(108,99,255,.15)",color:"var(--accent)",padding:"2px 8px",borderRadius:4,fontSize:12}}>{a.username||"system"}</span></td>
                  <td>{a.action}</td>
                  <td style={{color:"var(--muted)",fontSize:12}}>{new Date(a.created_at).toLocaleString()}</td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}
