const router  = require("express").Router();
const db      = require("../config/db");
const protect = require("../middleware/auth");

router.use(protect);

// Stats cards
router.get("/stats", async (req, res) => {
  try {
    const [[{ total_users }]]    = await db.execute("SELECT COUNT(*) AS total_users FROM users");
    const [[{ total_products }]] = await db.execute("SELECT COUNT(*) AS total_products FROM products");
    const [[{ low_stock }]]      = await db.execute("SELECT COUNT(*) AS low_stock FROM products WHERE stock < 20");
    const [[{ total_value }]]    = await db.execute("SELECT COALESCE(SUM(price*stock),0) AS total_value FROM products");
    res.json({ total_users, total_products, low_stock, total_value });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Activity log
router.get("/activity", async (req, res) => {
  try {
    const [rows] = await db.execute(
      `SELECT al.id, al.action, al.created_at, u.username
       FROM activity_log al
       LEFT JOIN users u ON al.user_id = u.id
       ORDER BY al.created_at DESC LIMIT 30`
    );
    res.json(rows);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
