require("dotenv").config();
const express = require("express");
const cors    = require("cors");
const path    = require("path");

const app = express();

// ── CORS — allow React frontend on port 3000 ──────────────────
app.use(cors({
  origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded avatar images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ── Routes ────────────────────────────────────────────────────
app.use("/api/auth",      require("./routes/auth"));
app.use("/api/profile",   require("./routes/profile"));
app.use("/api/products",  require("./routes/products"));
app.use("/api/users",     require("./routes/users"));
app.use("/api/dashboard", require("./routes/dashboard"));

// Health check — open http://localhost:5000/api/health to verify server is up
app.get("/api/health", (_, res) => res.json({ status: "ok", time: new Date() }));

// Catch-all for unknown routes
app.use((req, res) => res.status(404).json({ message: `Route ${req.url} not found` }));

// ── Start server ──────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("");
  console.log("╔══════════════════════════════════════╗");
  console.log(`║  🚀  Server running on port ${PORT}      ║`);
  console.log("║  Health: http://localhost:5000/api/health ║");
  console.log("╚══════════════════════════════════════╝");
  console.log("");
});
