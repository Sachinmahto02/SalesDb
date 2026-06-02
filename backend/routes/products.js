const router  = require("express").Router();
const db      = require("../config/db");
const protect = require("../middleware/auth");

router.use(protect);

// GET all
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM products ORDER BY id DESC");
    res.json(rows);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// GET one
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM products WHERE id=?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: "Not found" });
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// INSERT
router.post("/", async (req, res) => {
  const { name, category, price, stock } = req.body;
  if (!name) return res.status(400).json({ message: "Name is required" });
  try {
    const [result] = await db.execute(
      "INSERT INTO products (name, category, price, stock) VALUES (?,?,?,?)",
      [name, category || null, price || 0, stock || 0]
    );
    await db.execute("INSERT INTO activity_log (user_id, action) VALUES (?,?)",
      [req.user.id, `INSERT — added product: "${name}"`]);
    res.status(201).json({ message: "Product inserted", id: result.insertId });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// UPDATE
router.put("/:id", async (req, res) => {
  const { name, category, price, stock } = req.body;
  try {
    const [result] = await db.execute(
      "UPDATE products SET name=?, category=?, price=?, stock=? WHERE id=?",
      [name, category, price, stock, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ message: "Not found" });
    await db.execute("INSERT INTO activity_log (user_id, action) VALUES (?,?)",
      [req.user.id, `UPDATE — edited product id: ${req.params.id}`]);
    res.json({ message: "Product updated" });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const [result] = await db.execute("DELETE FROM products WHERE id=?", [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: "Not found" });
    await db.execute("INSERT INTO activity_log (user_id, action) VALUES (?,?)",
      [req.user.id, `DELETE — removed product id: ${req.params.id}`]);
    res.json({ message: "Product deleted" });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
