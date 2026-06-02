const router  = require("express").Router();
const db      = require("../config/db");
const protect = require("../middleware/auth");

router.use(protect);

// GET all users — any logged-in user can see the list
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.execute(
      "SELECT id, username, full_name, email, role, created_at FROM users ORDER BY created_at DESC"
    );
    res.json(rows);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// DELETE a user — admin only
router.delete("/:id", async (req, res) => {
  if (req.user.role !== "admin")
    return res.status(403).json({ message: "Only admins can delete users" });
  if (parseInt(req.params.id) === req.user.id)
    return res.status(400).json({ message: "You cannot delete your own account" });
  try {
    const [result] = await db.execute("DELETE FROM users WHERE id=?", [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: "User not found" });
    await db.execute("INSERT INTO activity_log (user_id, action) VALUES (?,?)",
      [req.user.id, `DELETE — removed user id: ${req.params.id}`]);
    res.json({ message: "User deleted" });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// PUT change role — admin only
router.put("/:id/role", async (req, res) => {
  if (req.user.role !== "admin")
    return res.status(403).json({ message: "Only admins can change roles" });
  const { role } = req.body;
  if (!["admin","user"].includes(role))
    return res.status(400).json({ message: "Role must be admin or user" });
  try {
    await db.execute("UPDATE users SET role=? WHERE id=?", [role, req.params.id]);
    await db.execute("INSERT INTO activity_log (user_id, action) VALUES (?,?)",
      [req.user.id, `UPDATE — changed user id ${req.params.id} role to ${role}`]);
    res.json({ message: "Role updated" });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
