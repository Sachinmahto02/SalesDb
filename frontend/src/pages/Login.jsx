import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";
import toast from "react-hot-toast";
import "./Login.css";

export default function Login() {
  const { login } = useAuth();
  const navigate  = useNavigate();

  // "login" or "register"
  const [mode, setMode] = useState("login");
  const [error, setError]   = useState("");
  const [loading, setLoading] = useState(false);

  // Login fields
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });

  // Register fields
  const [regForm, setRegForm] = useState({
    username: "", full_name: "", email: "", password: "", confirm: ""
  });

  // ── LOGIN ──────────────────────────────────────────────────
  const handleLogin = async e => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(loginForm.username, loginForm.password);
      toast.success("Welcome back!");
      navigate("/dashboard");
    } catch (err) {
      const msg = err.response?.data?.message || "Login failed. Check server is running.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  // ── REGISTER ───────────────────────────────────────────────
  const handleRegister = async e => {
    e.preventDefault();
    setError("");

    if (regForm.password !== regForm.confirm) {
      return setError("Passwords do not match");
    }
    if (regForm.password.length < 6) {
      return setError("Password must be at least 6 characters");
    }

    setLoading(true);
    try {
      await api.post("/auth/register", {
        username:  regForm.username,
        full_name: regForm.full_name,
        email:     regForm.email,
        password:  regForm.password,
      });
      toast.success("Account created! Please log in.");
      // Auto-fill login form with their new username
      setLoginForm({ username: regForm.username, password: "" });
      setRegForm({ username: "", full_name: "", email: "", password: "", confirm: "" });
      setMode("login");
    } catch (err) {
      const msg = err.response?.data?.message || "Registration failed.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const switchMode = (m) => { setMode(m); setError(""); };

  return (
    <div className="login-root">
      <div className="blob b1" /><div className="blob b2" />

      <div className="login-card">
        {/* Brand */}
        <div className="login-brand">
          <div className="brand-logo">⬡</div>
          <h1>SalesDB</h1>
          <p>{mode === "login" ? "Sign in to your dashboard" : "Create your account"}</p>
        </div>

        {/* Tab switcher */}
        <div className="auth-tabs">
          <button
            className={"auth-tab" + (mode === "login" ? " active" : "")}
            onClick={() => switchMode("login")}
            type="button"
          >
            Login
          </button>
          <button
            className={"auth-tab" + (mode === "register" ? " active" : "")}
            onClick={() => switchMode("register")}
            type="button"
          >
            Register
          </button>
        </div>

        {/* Error box */}
        {error && <div className="login-error">⚠ {error}</div>}

        {/* ── LOGIN FORM ── */}
        {mode === "login" && (
          <form onSubmit={handleLogin}>
            <div className="field">
              <label>Username or Email</label>
              <input
                value={loginForm.username}
                onChange={e => setLoginForm(p => ({ ...p, username: e.target.value }))}
                placeholder="Enter your username or email"
                autoComplete="username"
                required
              />
            </div>
            <div className="field">
              <label>Password</label>
              <input
                type="password"
                value={loginForm.password}
                onChange={e => setLoginForm(p => ({ ...p, password: e.target.value }))}
                placeholder="••••••••"
                autoComplete="current-password"
                required
              />
            </div>
            <button className="login-btn" type="submit" disabled={loading}>
              {loading ? <span className="spinner" /> : "Sign In →"}
            </button>
            <p className="switch-hint">
              Don't have an account?{" "}
              <span className="switch-link" onClick={() => switchMode("register")}>
                Create one
              </span>
            </p>
          </form>
        )}

        {/* ── REGISTER FORM ── */}
        {mode === "register" && (
          <form onSubmit={handleRegister}>
            <div className="field">
              <label>Username *</label>
              <input
                value={regForm.username}
                onChange={e => setRegForm(p => ({ ...p, username: e.target.value }))}
                placeholder="Choose a username"
                autoComplete="off"
                required
              />
            </div>
            <div className="field">
              <label>Full Name</label>
              <input
                value={regForm.full_name}
                onChange={e => setRegForm(p => ({ ...p, full_name: e.target.value }))}
                placeholder="Your full name (optional)"
              />
            </div>
            <div className="field">
              <label>Email *</label>
              <input
                type="email"
                value={regForm.email}
                onChange={e => setRegForm(p => ({ ...p, email: e.target.value }))}
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>
            <div className="field">
              <label>Password * (min 6 characters)</label>
              <input
                type="password"
                value={regForm.password}
                onChange={e => setRegForm(p => ({ ...p, password: e.target.value }))}
                placeholder="••••••••"
                required
                minLength={6}
              />
            </div>
            <div className="field">
              <label>Confirm Password *</label>
              <input
                type="password"
                value={regForm.confirm}
                onChange={e => setRegForm(p => ({ ...p, confirm: e.target.value }))}
                placeholder="••••••••"
                required
              />
            </div>
            <button className="login-btn reg-btn" type="submit" disabled={loading}>
              {loading ? <span className="spinner" /> : "Create Account →"}
            </button>
            <p className="switch-hint">
              Already have an account?{" "}
              <span className="switch-link" onClick={() => switchMode("login")}>
                Sign in
              </span>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
