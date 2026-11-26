const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME || 'estulanches',
  user: process.env.DB_USER || 'estu',
  password: process.env.DB_PASSWORD || 'estu123'
});

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      price NUMERIC(10,2) NOT NULL CHECK (price >= 0),
      available BOOLEAN NOT NULL DEFAULT TRUE
    );
    CREATE TABLE IF NOT EXISTS orders (
      id SERIAL PRIMARY KEY,
      student_name VARCHAR(100) NOT NULL,
      product_id INTEGER NOT NULL REFERENCES products(id),
      quantity INTEGER NOT NULL CHECK (quantity > 0),
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const count = await pool.query('SELECT COUNT(*) FROM products');
  if (Number(count.rows[0].count) === 0) {
    await pool.query(
      'INSERT INTO products (name, price) VALUES ($1, $2), ($3, $4), ($5, $6)',
      ['Coxinha', 6.00, 'Suco natural', 5.00, 'Pao de queijo', 4.00]
    );
  }
}

module.exports = { pool, initDb };