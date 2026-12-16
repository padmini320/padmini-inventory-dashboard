const router = require('express').Router();
const pool = require('../db');
const { authenticate } = require('../middleware/auth');
router.use(authenticate);
router.get('/summary', async (_req, res, next) => {
  try {
    const [summary, categories, stock] = await Promise.all([
      pool.query('SELECT COUNT(*)::int AS total_products, COALESCE(SUM(quantity),0)::int AS total_units, COUNT(*) FILTER (WHERE quantity <= 5)::int AS low_stock, COALESCE(SUM(quantity * price),0)::numeric(12,2) AS inventory_value FROM products'),
      pool.query('SELECT category, SUM(quantity)::int AS units FROM products GROUP BY category ORDER BY units DESC LIMIT 8'),
      pool.query('SELECT name, quantity FROM products ORDER BY quantity ASC LIMIT 8')
    ]);
    res.json({ summary: summary.rows[0], categoryData: categories.rows, stockData: stock.rows });
  } catch (err) { next(err); }
});
module.exports = router;
