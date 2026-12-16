const router = require('express').Router();
const pool = require('../db');
const { authenticate, allowRoles } = require('../middleware/auth');
const { parseProduct } = require('../utils/validation');
router.use(authenticate);
router.get('/', async (req, res, next) => {
  try {
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, Number.parseInt(req.query.limit, 10) || 10));
    const allowedSort = ['name', 'category', 'quantity', 'price', 'created_at'];
    const sort = allowedSort.includes(req.query.sort) ? req.query.sort : 'created_at';
    const direction = req.query.direction === 'asc' ? 'ASC' : 'DESC';
    const search = `%${String(req.query.search || '').slice(0, 100)}%`;
    const values = [search, limit, (page - 1) * limit];
    const data = await pool.query(`SELECT id,name,sku,category,quantity,price,created_at FROM products WHERE name ILIKE $1 OR sku ILIKE $1 OR category ILIKE $1 ORDER BY ${sort} ${direction} LIMIT $2 OFFSET $3`, values);
    const count = await pool.query('SELECT COUNT(*)::int AS total FROM products WHERE name ILIKE $1 OR sku ILIKE $1 OR category ILIKE $1', [search]);
    res.json({ items: data.rows, page, limit, total: count.rows[0].total, totalPages: Math.ceil(count.rows[0].total / limit) });
  } catch (err) { next(err); }
});
router.post('/', allowRoles('admin'), async (req, res, next) => {
  try { const p = parseProduct(req.body); const r = await pool.query('INSERT INTO products(name,sku,category,quantity,price) VALUES($1,$2,$3,$4,$5) RETURNING *', [p.name,p.sku,p.category,p.quantity,p.price]); res.status(201).json(r.rows[0]); }
  catch (err) { next(err); }
});
router.put('/:id', allowRoles('admin'), async (req, res, next) => {
  try { const p = parseProduct(req.body); const r = await pool.query('UPDATE products SET name=$1,sku=$2,category=$3,quantity=$4,price=$5,updated_at=NOW() WHERE id=$6 RETURNING *', [p.name,p.sku,p.category,p.quantity,p.price,req.params.id]); if (!r.rowCount) return res.status(404).json({message:'Product not found'}); res.json(r.rows[0]); }
  catch (err) { next(err); }
});
router.delete('/:id', allowRoles('admin'), async (req, res, next) => {
  try { const r = await pool.query('DELETE FROM products WHERE id=$1 RETURNING id', [req.params.id]); if (!r.rowCount) return res.status(404).json({message:'Product not found'}); res.json({message:'Product deleted'}); }
  catch (err) { next(err); }
});
module.exports = router;
