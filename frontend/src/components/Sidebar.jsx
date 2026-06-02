import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Sidebar.css";

const NAV = [
  { to: "/dashboard",          icon: "⬡", label: "Overview"    },
  { to: "/dashboard/products", icon: "⊞", label: "SQL Manager" },
  { to: "/dashboard/users",    icon: "👥", label: "Users"       },
  { to: "/dashboard/profile",  icon: "◎", label: "Profile"     },
  { to: "/dashboard/activity", icon: "◈", label: "Activity Log" },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <aside className="sidebar">
      <div className="sb-brand">
        <span className="sb-hex">⬡</span>
        <span className="sb-name">SalesDB</span>
      </div>

      <nav className="sb-nav">
        {NAV.map(({ to, icon, label }) => (
          <NavLink key={to} to={to} end={to === "/dashboard"}
            className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
            <span>{icon}</span> {label}
          </NavLink>
        ))}
      </nav>

      <div className="sb-footer">
        <div className="sb-user">
          <div className="sb-avatar">
            {user?.avatar_url
              ? <img src={`http://localhost:5000${user.avatar_url}`} alt="" />
              : user?.username?.[0]?.toUpperCase()}
          </div>
          <div>
            <div className="sb-uname">{user?.full_name || user?.username}</div>
            <div className="sb-role">{user?.role}</div>
          </div>
        </div>
        <button className="sb-logout" onClick={() => { logout(); navigate("/"); }} title="Logout">⏻</button>
      </div>
    </aside>
  );
}
