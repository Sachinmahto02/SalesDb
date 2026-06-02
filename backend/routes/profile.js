const router  = require("express").Router();
const bcrypt  = require("bcryptjs");
const multer  = require("multer");
const path    = require("path");
const fs      = require("fs");
const db      = require("../config/db");
const protect = require("../middleware/auth");

// ── File upload setup ────────────────────────────────────────
const uploadDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const upload = multer({
  storage: multer.diskStorage({
    destination: (_, __, cb) => cb(null, uploadDir),
    filename:    (req, file, cb) => {
      const ext = path.extname(file.originalname);
      cb(null, `avatar_${req.user.id}_${Date.now()}${ext}`);
    },
  }),
  limits:     { fileSize: 2 * 1024 * 1024 },
  fileFilter: (_, file, cb) =>
    cb(null, ["image/jpeg","image/png","image/webp","image/gif"].includes(file.mimetype)),
});

// ── GET /api/profile ─────────────────────────────────────────
router.get("/", protect, async (req, res) => {
  const [rows] = await db.execute(
    "SELECT id, username, email, full_name, avatar_url, role, created_at FROM users WHERE id=?",
    [req.user.id]
  );
  if (!rows.length) return res.status(404).json({ message: "Not found" });
  res.json(rows[0]);
});

// ── PUT /api/profile ─────────────────────────────────────────
router.put("/", protect, async (req, res) => {
  const { full_name, email } = req.body;
  try {
    await db.execute("UPDATE users SET full_name=?, email=? WHERE id=?",
      [full_name, email, req.user.id]);
    await db.execute("INSERT INTO activity_log (user_id, action) VALUES (?,?)",
      [req.user.id, "Updated profile info"]);
    res.json({ message: "Profile updated" });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── POST /api/profile/avatar ──────────────────────────────────
router.post("/avatar", protect, upload.single("avatar"), async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });
  const avatarUrl = `/uploads/${req.file.filename}`;
  try {
    const [rows] = await db.execute("SELECT avatar_url FROM users WHERE id=?", [req.user.id]);
    const old = rows[0]?.avatar_url;
    if (old) {
      const p = path.join(__dirname, "..", old);
      if (fs.existsSync(p)) fs.unlinkSync(p);
    }
    await db.execute("UPDATE users SET avatar_url=? WHERE id=?", [avatarUrl, req.user.id]);
    await db.execute("INSERT INTO activity_log (user_id, action) VALUES (?,?)",
      [req.user.id, "Updated profile picture"]);
    res.json({ message: "Avatar updated", avatar_url: avatarUrl });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── DELETE /api/profile/avatar ────────────────────────────────
router.delete("/avatar", protect, async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT avatar_url FROM users WHERE id=?", [req.user.id]);
    const old = rows[0]?.avatar_url;
    if (old) {
      const p = path.join(__dirname, "..", old);
      if (fs.existsSync(p)) fs.unlinkSync(p);
    }
    await db.execute("UPDATE users SET avatar_url=NULL WHERE id=?", [req.user.id]);
    res.json({ message: "Avatar removed" });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ── PUT /api/profile/password ─────────────────────────────────
router.put("/password", protect, async (req, res) => {
  const { current_password, new_password } = req.body;
  if (!current_password || !new_password)
    return res.status(400).json({ message: "Both fields are required" });
  try {
    const [rows] = await db.execute("SELECT password FROM users WHERE id=?", [req.user.id]);
    const ok = await bcrypt.compare(current_password, rows[0].password);
    if (!ok) return res.status(401).json({ message: "Current password is wrong" });
    const hash = await bcrypt.hash(new_password, 10);
    await db.execute("UPDATE users SET password=? WHERE id=?", [hash, req.user.id]);
    await db.execute("INSERT INTO activity_log (user_id, action) VALUES (?,?)",
      [req.user.id, "Changed password"]);
    res.json({ message: "Password changed successfully" });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
