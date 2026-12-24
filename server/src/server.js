import mongoose from 'mongoose';
import app from './app.js';

const { PORT = 5000, MONGODB_URI } = process.env;

if (!MONGODB_URI) {
  console.error('MONGODB_URI is missing. Copy .env.example to .env and set it.');
  process.exit(1);
}

try {
  await mongoose.connect(MONGODB_URI);
  app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
} catch (err) {
  console.error('Could not connect to MongoDB:', err.message);
  process.exit(1);
}
