const formatDate = (value) => new Date(value).toLocaleDateString('en-IN');
const formatMoney = (value) => value.toLocaleString('en-IN', { style: 'currency', currency: 'INR' });

export default function ExpenseList({ items, onDelete }) {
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
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
