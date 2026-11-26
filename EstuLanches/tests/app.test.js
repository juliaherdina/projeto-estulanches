const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../src/app');
const { pool, initDb } = require('../src/db');

test.before(async () => {
  await initDb();
});

test('GET /health confirma conexao com o banco', async () => {
  const response = await request(app).get('/health');
  assert.equal(response.status, 200);
  assert.equal(response.body.database, 'connected');
});

test('GET /api/products lista produtos', async () => {
  const response = await request(app).get('/api/products');
  assert.equal(response.status, 200);
  assert.ok(Array.isArray(response.body));
  assert.ok(response.body.length >= 1);
});

test('POST /api/products rejeita preco invalido', async () => {
  const response = await request(app).post('/api/products').send({ name: 'Teste', price: -2 });
  assert.equal(response.status, 400);
});

test('POST /api/orders rejeita quantidade zero', async () => {
  const response = await request(app).post('/api/orders')
    .send({ student_name: 'Aluno Teste', product_id: 1, quantity: 0 });
  assert.equal(response.status, 400);
});

test.after(async () => {
  await pool.end();
});