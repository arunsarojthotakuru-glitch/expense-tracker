// Request handling and validation tests. These do not need a database.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/app.js';
import Expense from '../src/models/Expense.js';

const url = '/api/expenses';
const id = '507f1f77bcf86cd799439011';

test('rejects a new expense with missing fields', async () => {
  const res = await request(app).post(url).send({});
  assert.equal(res.status, 400);
  assert.match(res.body.error, /Title is required/);
  assert.match(res.body.error, /Amount is required/);
});

test('rejects a negative amount', async () => {
  const res = await request(app).post(url).send({ title: 'A', amount: -5 });
  assert.equal(res.status, 400);
});

test('rejects notes longer than 500 characters', async () => {
  const res = await request(app).post(url).send({ title: 'A', amount: 5, notes: 'x'.repeat(501) });
  assert.equal(res.status, 400);
  assert.match(res.body.error, /Notes must be at most 500 characters/);
});

test('rejects an unknown category filter', async () => {
  const res = await request(app).get(`${url}?category=Nope`);
  assert.equal(res.status, 400);
});

test('rejects a malformed id', async () => {
  const res = await request(app).delete(`${url}/123`);
  assert.equal(res.status, 400);
});

test('rejects malformed JSON', async () => {
  const res = await request(app).post(url).set('Content-Type', 'application/json').send('{bad');
  assert.equal(res.status, 400);
});

test('returns 404 for a record that does not exist', async (t) => {
  t.mock.method(Expense, 'findByIdAndDelete', async () => null);
  const res = await request(app).delete(`${url}/${id}`);
  assert.equal(res.status, 404);
});

test('returns 404 for an unknown route', async () => {
  const res = await request(app).get('/nope');
  assert.equal(res.status, 404);
});
