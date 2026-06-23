import { Schema, model } from 'mongoose';
import { IBudget } from '../types';

const budgetSchema = new Schema<IBudget>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: ['Food', 'Travel', 'Education', 'Entertainment', 'Shopping', 'Health', 'Other'],
        message: '{VALUE} is not a valid category',
      },
    },
    limit: {
      type: Number,
      required: [true, 'Limit is required'],
      min: [0, 'Limit must be a positive number'],
    },
  },
  {
    timestamps: true,
  }
);

// Allow one budget limit per category per user
budgetSchema.index({ userId: 1, category: 1 }, { unique: true });

export const Budget = model<IBudget>('Budget', budgetSchema);
