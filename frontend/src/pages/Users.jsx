import { useEffect, useState, useCallback } from "react";
import api from "../utils/api";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function Users() {
  const { user: me } = useAuth();
  const [users, setUsers] = useState([]);

  const load = useCallback(() => {
    api.get("/users").then(r => setUsers(r.data)).catch(console.error);
  }, []);

  useEffect(() => { load(); const t = setInterval(load, 5000); return () => clearInterval(t); }, [load]);

  const deleteUser = async id => {
    if (id === me?.id) return toast.error("You cannot delete your own account here");
    if (!window.confirm("Delete this user?")) return;
    try {
      await api.delete(`/users/${id}`);
      toast.success("User deleted");
      load();
    } catch (err) { toast.error(err.response?.data?.message || "Failed"); }
  };

  const toggleRole = async (id, currentRole) => {
    const newRole = currentRole === "admin" ? "user" : "admin";
    try {
      await api.put(`/users/${id}/role`, { role: newRole });
      toast.success(`Role changed to ${newRole}`);
      load();
    } catch (err) { toast.error(err.response?.data?.message || "Failed"); }
  };

  return (
    <div>
      <div className="page-header">
        <h2>All Users</h2>
        <p>Every registered account — auto-refreshes every 5 seconds</p>
      </div>
      <div className="card tbl-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th><th>Username</th><th>Full Name</th>
              <th>Email</th><th>Role</th><th>Joined</th>
              {me?.role === "admin" && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {users.length === 0
              ? <tr><td colSpan={7} style={{textAlign:"center",color:"var(--muted)",padding:24}}>No users yet</td></tr>
              : users.map(u => (
                <tr key={u.id}>
                  <td style={{color:"var(--muted)",fontFamily:"monospace",fontSize:12}}>#{u.id}</td>
                  <td style={{fontWeight:600}}>
                    {u.username}
                    {u.id === me?.id && <span style={{marginLeft:6,fontSize:11,color:"var(--accent)"}}>(you)</span>}
                  </td>
                  <td>{u.full_name || <span style={{color:"var(--muted)"}}>—</span>}</td>
                  <td style={{fontSize:13}}>{u.email}</td>
                  <td>
                    <span className={`badge ${u.role === "admin" ? "badge-green" : "badge-yellow"}`}>
                      {u.role}
                    </span>
                  </td>
                  <td style={{color:"var(--muted)",fontSize:12}}>
                    {new Date(u.created_at).toLocaleDateString()}
                  </td>
                  {me?.role === "admin" && (
                    <td>
                      <div style={{display:"flex",gap:6}}>
                        {u.id !== me?.id && (
                          <>
                            <button
                              className="btn btn-ghost btn-sm"
                              onClick={() => toggleRole(u.id, u.role)}
                              title="Toggle admin/user role"
                            >
                              {u.role === "admin" ? "→ user" : "→ admin"}
                            </button>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => deleteUser(u.id)}
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}
