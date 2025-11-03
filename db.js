
const dotenv = require('dotenv');
dotenv.config();
const { Pool } = require('pg');

const itemsPool = new Pool({
  connectionString: process.env.DB_CONNECTION_STRING,
  ssl: {
    rejectUnauthorized: false
  }
});


itemsPool.connect()
  .then(() => console.log('✅ Connection to Render PostgreSQL successful!'))
  .catch(err => console.error('❌ Database connection failed:', err.message));

module.exports = itemsPool;
