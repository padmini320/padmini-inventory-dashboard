require('dotenv').config();
const bcrypt = require('bcryptjs');
const pool = require('./src/db');
(async () => {
  try {
    const adminHash = await bcrypt.hash('AdminDemo@123', 12);
    const staffHash = await bcrypt.hash('StaffDemo@123', 12);
    await pool.query(`INSERT INTO users(name,email,password_hash,role) VALUES
      ('Demo Admin','admin@example.com',$1,'admin'),('Demo Staff','staff@example.com',$2,'staff')
      ON CONFLICT(email) DO NOTHING`, [adminHash, staffHash]);
    await pool.query(`INSERT INTO products(name,sku,category,quantity,price) VALUES
      ('Wireless Mouse','WM-100','Electronics',32,599),('Notebook Set','NB-210','Stationery',8,149),
      ('USB-C Hub','UH-300','Electronics',4,1299),('Desk Organizer','DO-410','Office',17,349),
      ('Ball Pen Pack','BP-510','Stationery',3,99) ON CONFLICT(sku) DO NOTHING`);
    console.log('Demo data inserted');
  } catch (e) { console.error(e); process.exitCode = 1; }
  finally { await pool.end(); }
})();
