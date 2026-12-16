require('dotenv').config();
if (!process.env.DATABASE_URL || !process.env.JWT_SECRET) throw new Error('DATABASE_URL and JWT_SECRET must be configured');
const app = require('./app');
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`API listening on port ${port}`));
