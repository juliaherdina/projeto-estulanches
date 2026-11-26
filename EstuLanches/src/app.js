const express = require('express');
const { pool } = require('./db');
const { isValidProductInput, isValidOrderInput } = require('./validation');

const app = express();
app.use(express.json());
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.type('html').send(`
    <h1>EstuLanches</h1>
    <p>Sistema da cantina escolar funcionando!</p>
    <p>Rotas: <a href="/health">/health</a> | <a href="/api/products">/api/products</a></p>
  `);
});

app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch (error) {
    res.status(503).json({ status: 'error', database: 'disconnected' });
  }
});

app.get('/api/products', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM products ORDER BY id');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: 'Nao foi possivel consultar os produtos.' });
  }
});

app.post('/api/products', async (req, res) => {
  const { name, price } = req.body;
  if (!isValidProductInput(name, price)) {
    return res.status(400).json({ error: 'Informe nome e preco valido (zero ou maior).' });
  }
  try {
    const result = await pool.query(
      'INSERT INTO products (name, price) VALUES ($1, $2) RETURNING *',
      [name.trim(), Number(price)]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Nao foi possivel cadastrar o produto.' });
  }
});

app.get('/api/orders', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT o.id, o.student_name, o.quantity, o.created_at,
             p.name AS product_name, p.price,
             (p.price * o.quantity) AS total
      FROM orders o JOIN products p ON p.id = o.product_id
      ORDER BY o.id DESC
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: 'Nao foi possivel consultar os pedidos.' });
  }
});

app.post('/api/orders', async (req, res) => {
  const { student_name, product_id, quantity } = req.body;
  if (!isValidOrderInput(student_name, product_id, quantity)) {
    return res.status(400).json({ error: 'Informe nome, produto e quantidade inteira maior que zero.' });
  }
  try {
    const product = await pool.query('SELECT id FROM products WHERE id = $1 AND available = TRUE', [Number(product_id)]);
    if (product.rowCount === 0) {
      return res.status(404).json({ error: 'Produto nao encontrado ou indisponivel.' });
    }
    const result = await pool.query(
      'INSERT INTO orders (student_name, product_id, quantity) VALUES ($1, $2, $3) RETURNING *',
      [student_name.trim(), Number(product_id), Number(quantity)]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Nao foi possivel registrar o pedido.' });
  }
});

module.exports = app;