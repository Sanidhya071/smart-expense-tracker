import { Document, Types } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IExpense extends Document {
  userId: Types.ObjectId | string;
  amount: number;
  category: 'Food' | 'Travel' | 'Education' | 'Entertainment' | 'Shopping' | 'Health' | 'Other';
  description?: string;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface IIncome extends Document {
  userId: Types.ObjectId | string;
  amount: number;
  source: string;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface IBudget extends Document {
  userId: Types.ObjectId | string;
  category: 'Food' | 'Travel' | 'Education' | 'Entertainment' | 'Shopping' | 'Health' | 'Other';
  limit: number;
  createdAt: Date;
  updatedAt: Date;
}

import { Request } from 'express';
export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
  };
}

