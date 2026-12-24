import express from 'express';
import expenses from './routes/expenses.js';
import { errorHandler, notFound } from './middleware/errors.js';

const app = express();

app.use(express.json({ limit: '10kb' }));
app.use('/api/expenses', expenses);
app.use(notFound);
app.use(errorHandler);

export default app;
