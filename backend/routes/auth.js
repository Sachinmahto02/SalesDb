const router  = require("express").Router();
const bcrypt  = require("bcryptjs");
const jwt     = require("jsonwebtoken");
const db      = require("../config/db");
const protect = require("../middleware/auth");

// ── POST /api/auth/register ───────────────────────────────────
router.post("/register", async (req, res) => {
  const { username, email, password, full_name } = req.body;
  if (!username || !email || !password)
    return res.status(400).json({ message: "username, email and password are required" });

  try {
    const hash = await bcrypt.hash(password, 10);
    const [result] = await db.execute(
      "INSERT INTO users (username, email, password, full_name) VALUES (?,?,?,?)",
      [username, email, hash, full_name || ""]
    );
    res.status(201).json({ message: "Registered successfully", userId: result.insertId });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY")
      return res.status(409).json({ message: "Username or email already taken" });
    console.error("Register error:", err);
    res.status(500).json({ message: "Server error during registration" });
  }
});

// ── POST /api/auth/login ──────────────────────────────────────
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return res.status(400).json({ message: "Username and password are required" });

  try {
    // Accept both username or email in the username field
    const [rows] = await db.execute(
      "SELECT * FROM users WHERE username = ? OR email = ? LIMIT 1",
      [username, username]
    );

    if (rows.length === 0)
      return res.status(401).json({ message: "No account found with that username or email" });

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(401).json({ message: "Incorrect password" });

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
    );

    // Log the activity
    await db.execute(
      "INSERT INTO activity_log (user_id, action) VALUES (?,?)",
      [user.id, "Logged in"]
    );

    res.json({
      token,
      user: {
        id:         user.id,
        username:   user.username,
        email:      user.email,
        full_name:  user.full_name,
        avatar_url: user.avatar_url,
        role:       user.role,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error during login. Check DB connection." });
  }
});

// ── GET /api/auth/me ──────────────────────────────────────────
router.get("/me", protect, async (req, res) => {
  try {
    const [rows] = await db.execute(
      "SELECT id, username, email, full_name, avatar_url, role, created_at FROM users WHERE id = ?",
      [req.user.id]
    );
    if (!rows.length) return res.status(404).json({ message: "User not found" });
    res.json(rows[0]);
  } catch (err) {
    console.error("Me error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
