import { useEffect, useState } from 'react';
import * as api from './api.js';
import ExpenseForm from './components/ExpenseForm.jsx';
import ExpenseList from './components/ExpenseList.jsx';
import { CATEGORIES } from './constants.js';

export default function App() {
  const [items, setItems] = useState([]);
  const [filters, setFilters] = useState({ search: '', category: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [version, setVersion] = useState(0); // bump to reload the list
  const [editingExpense, setEditingExpense] = useState(null);

  useEffect(() => {
    const controller = new AbortController(); // cancels outdated searches
    api
      .getExpenses(filters, controller.signal)
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message);
        setLoading(false);
      });
    return () => controller.abort();
  }, [filters, version]);

  // Runs a change, shows any error, then reloads the list.
  async function run(action) {
    setError('');
    try {
      await action();
      setVersion((v) => v + 1);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  const setFilter = (e) => {
    setError('');
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <main>
      <h1>Expense Tracker</h1>
      <ExpenseForm
        onAdd={(data) => run(() => api.createExpense(data))}
        onEdit={(id, data) => run(() => api.updateExpense(id, data))}
        isEditing={editingExpense !== null}
        expense={editingExpense}
      />
      <div className="filters">
        <input name="search" placeholder="Search by title" aria-label="Search" value={filters.search} onChange={setFilter} />
        <select name="category" aria-label="Filter by category" value={filters.category} onChange={setFilter}>
          <option value="">All categories</option>
          {CATEGORIES.map((category) => <option key={category}>{category}</option>)}
        </select>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      {loading ? (
        <p>Loading…</p>
      ) : (
        <ExpenseList
          items={items}
          onDelete={(id) => run(() => api.deleteExpense(id))}
          onEdit={(id) => setEditingExpense(items.find((item) => item._id === id) || null)}
        />
      )}
    </main>
  );
}
