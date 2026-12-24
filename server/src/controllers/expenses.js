import Expense, { CATEGORIES } from '../models/Expense.js';
import { HttpError } from '../middleware/errors.js';

// Only these fields may be set by a client.
const FIELDS = ['title', 'amount', 'category', 'date', 'notes'];

const pickFields = (body = {}) =>
  Object.fromEntries(FIELDS.filter((key) => key in body).map((key) => [key, body[key]]));

// Stops user input from being treated as a regular expression.
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export async function list(req, res) {
  const { category, search } = req.query;
  const filter = {};

  if (category) {
    if (!CATEGORIES.includes(category)) throw new HttpError(400, 'Invalid category');
    filter.category = category;
  }
  if (search) {
    filter.title = new RegExp(escapeRegex(String(search)), 'i');
  }

  res.json(await Expense.find(filter).sort({ date: -1, createdAt: -1 }));
}

export async function create(req, res) {
  res.status(201).json(await Expense.create(pickFields(req.body)));
}

export async function update(req, res) {
  const updated = await Expense.findByIdAndUpdate(req.params.id, pickFields(req.body), {
    returnDocument: 'after',
    runValidators: true,
  });
  if (!updated) throw new HttpError(404, 'Expense not found');
  res.json(updated);
}

export async function remove(req, res) {
  const deleted = await Expense.findByIdAndDelete(req.params.id);
  if (!deleted) throw new HttpError(404, 'Expense not found');
  res.status(204).end();
}
