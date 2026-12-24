import mongoose from 'mongoose';

export const CATEGORIES = ['Food', 'Travel', 'Bills', 'Shopping', 'Other'];

const expenseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [100, 'Title must be at most 100 characters'],
    },
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: [0.01, 'Amount must be greater than 0'],
    },
    category: {
      type: String,
      enum: { values: CATEGORIES, message: 'Invalid category' },
      default: 'Other',
    },
    date: { type: Date, default: Date.now },
    notes: { type: String, trim: true, maxlength: [500, 'Notes must be at most 500 characters'] },
  },
  { timestamps: true },
);

export default mongoose.model('Expense', expenseSchema);
