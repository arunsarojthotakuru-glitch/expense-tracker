const BASE = '/api/expenses';

async function request(path = '', options = {}) {
  const res = await fetch(BASE + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (res.status === 204) return null;

  const data = await res.json().catch(() => null);
  if (!res.ok || data === null) {
    throw new Error(data?.error || 'Could not reach the server');
  }
  return data;
}

export const getExpenses = (filters, signal) =>
  request(`?${new URLSearchParams(filters)}`, { signal });

export const createExpense = (body) =>
  request('', { method: 'POST', body: JSON.stringify(body) });

export const updateExpense = (id, body) =>
  request(`/${id}`, { method: 'PATCH', body: JSON.stringify(body) });

export const deleteExpense = (id) => request(`/${id}`, { method: 'DELETE' });
