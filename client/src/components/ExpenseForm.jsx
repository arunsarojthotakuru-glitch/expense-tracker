import { useState } from 'react';

import { CATEGORIES } from '../constants.js';

const EMPTY = { title: '', amount: '', category: 'Food', date: '', notes: '' };

export default function ExpenseForm({
  onAdd,
  onEdit,
  isEditing,
  expense,
}) {
  const [form, setForm] = useState(() => {
    if (isEditing && expense) {
      return {
        title: expense.title,
        amount: expense.amount,
        category: expense.category,
        date: expense.date || '',
        notes: expense.notes || '',
      };
    }
    return EMPTY;
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    const data = { ...form, date: form.date || undefined };
    let saved;
    if (onEdit && isEditing) {
      // Edit mode: send the full updated record back from the server
      saved = await onEdit(expense._id, data);
      if (saved) {
        setForm(saved);
      }
    } else {
      saved = await onAdd(data);
    }
    setSaving(false);
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <input
        name="title"
        placeholder="Title"
        aria-label="Title"
        value={form.title}
        onChange={handleChange}
        maxLength={100}
        required
      />
      <input
        type="number"
        name="amount"
        placeholder="Amount (₹)"
        aria-label="Amount"
        value={form.amount}
        onChange={handleChange}
        min="0.01"
        step="0.01"
        required
      />
      <select name="category" aria-label="Category" value={form.category} onChange={handleChange}>
        {CATEGORIES.map((category) => <option key={category}>{category}</option>)}
      </select>
      <label>
        Date (today if empty)
        <input type="date" name="date" value={form.date} onChange={handleChange} />
      </label>
      <textarea
        name="notes"
        placeholder="Notes (optional)"
        aria-label="Notes"
        value={form.notes}
        onChange={handleChange}
        maxLength={500}
      />
      <button disabled={saving}>
        {saving ? 'Saving…' : isEditing ? 'Update' : 'Add expense'} 
      </button>
    </form>
  );
}
