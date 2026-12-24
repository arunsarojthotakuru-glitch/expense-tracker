import { useState } from 'react';

import ExpenseForm from './ExpenseForm.jsx';

const formatDate = (value) => new Date(value).toLocaleDateString('en-IN');
const formatMoney = (value) => value.toLocaleString('en-IN', { style: 'currency', currency: 'INR' });

export default function ExpenseList({ items, onDelete, onEdit }) {
  const [editingId, setEditingId] = useState(null);

  if (items.length === 0) return <p>No expenses found.</p>;

  const total = items.reduce((sum, item) => sum + item.amount, 0);

  return (
    <>
      <p><strong>Total: {formatMoney(total)}</strong></p>
      <ul className="list">
        {items.map((item) => (
          <li className="card" key={item._id}>
            <div>
              <strong>{item.title}</strong>: {formatMoney(item.amount)}
              <div className="muted">{item.category}, {formatDate(item.date)}</div>
              {item.notes && <div className="muted">{item.notes}</div>}
            </div>
            <div className="actions">
              <button className="danger" onClick={() => window.confirm('Delete this expense?') && onDelete(item._id)}>
                Delete
              </button>
              <button className="secondary" onClick={() => setEditingId(item._id)}>
                Edit
              </button>
            </div>
          </li>
        ))}
      </ul>
      {editingId && (
        <ExpenseForm
          onAdd={(data) => onEdit(editingId, data)}
          isEditing
          expense={items.find((item) => item._id === editingId)}
        />
      )}
    </>
  );
}
