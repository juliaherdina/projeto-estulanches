const test = require('node:test');
const assert = require('node:assert/strict');
const { isValidProductInput, isValidOrderInput } = require('../src/validation');

test('teste unitario: aceita produto com nome e preco valido', () => {
  assert.equal(isValidProductInput('Suco', 5), true);
});

test('teste unitario: rejeita preco negativo', () => {
  assert.equal(isValidProductInput('Suco', -1), false);
});

test('teste unitario: aceita pedido com quantidade positiva', () => {
  assert.equal(isValidOrderInput('Joao', 1, 2), true);
});

test('teste unitario: rejeita quantidade zero', () => {
  assert.equal(isValidOrderInput('Joao', 1, 0), false);
});
