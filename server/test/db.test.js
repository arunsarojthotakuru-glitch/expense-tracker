// Full create/read/update/delete flow against a real MongoDB.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import request from 'supertest';
import app from '../src/app.js';

const uri = process.env.TEST_MONGODB_URI;

test('CRUD flow', { skip: !uri && 'set TEST_MONGODB_URI to run' }, async (t) => {
  await mongoose.connect(uri);
  t.after(() => mongoose.disconnect());
  const url = '/api/expenses';

  const created = await request(app).post(url).send({ title: 'Test (Lunch)', amount: 120 });
  assert.equal(created.status, 201);
  const { _id } = created.body;

  const found = await request(app).get(url).query({ search: '(lunch)' });
  assert.ok(found.body.some((item) => item._id === _id));

  const updated = await request(app).patch(`${url}/${_id}`).send({ amount: 150 });
  assert.equal(updated.body.amount, 150);

  assert.equal((await request(app).delete(`${url}/${_id}`)).status, 204);
});
