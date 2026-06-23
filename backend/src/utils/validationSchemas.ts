import { z } from 'zod';

export const registerSchema = z.object({
  body: z.object({
    name: z.string({
      required_error: 'Name is required',
    }).trim().min(2, 'Name must be at least 2 characters'),
    email: z.string({
      required_error: 'Email is required',
    }).email('Please provide a valid email address'),
    password: z.string({
      required_error: 'Password is required',
    }).min(6, 'Password must be at least 6 characters'),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string({
      required_error: 'Email is required',
    }).email('Please provide a valid email address'),
    password: z.string({
      required_error: 'Password is required',
    }),
  }),
});

const categoryEnum = z.enum(['Food', 'Travel', 'Education', 'Entertainment', 'Shopping', 'Health', 'Other'], {
  required_error: 'Category is required',
  invalid_type_error: 'Invalid category selected',
});

// Expense schemas
export const createExpenseSchema = z.object({
  body: z.object({
    amount: z.number({
      required_error: 'Amount is required',
    }).positive('Amount must be a positive number'),
    category: categoryEnum,
    description: z.string().optional(),
    date: z.preprocess((val) => (typeof val === 'string' && val ? new Date(val) : val), z.date({
      required_error: 'Date is required',
      invalid_type_error: 'Invalid date format',
    })),
  }),
});

export const updateExpenseSchema = z.object({
  body: z.object({
    amount: z.number().positive('Amount must be a positive number').optional(),
    category: categoryEnum.optional(),
    description: z.string().optional(),
    date: z.preprocess((val) => (typeof val === 'string' && val ? new Date(val) : val), z.date({
      invalid_type_error: 'Invalid date format',
    })).optional(),
  }),
});

// Income schemas
export const createIncomeSchema = z.object({
  body: z.object({
    amount: z.number({
      required_error: 'Amount is required',
    }).positive('Amount must be a positive number'),
    source: z.string({
      required_error: 'Source is required',
    }).trim().min(1, 'Source cannot be empty'),
    date: z.preprocess((val) => (typeof val === 'string' && val ? new Date(val) : val), z.date({
      required_error: 'Date is required',
      invalid_type_error: 'Invalid date format',
    })),
  }),
});

export const updateIncomeSchema = z.object({
  body: z.object({
    amount: z.number().positive('Amount must be a positive number').optional(),
    source: z.string().trim().min(1, 'Source cannot be empty').optional(),
    date: z.preprocess((val) => (typeof val === 'string' && val ? new Date(val) : val), z.date({
      invalid_type_error: 'Invalid date format',
    })).optional(),
  }),
});

// Budget schemas
export const createBudgetSchema = z.object({
  body: z.object({
    category: categoryEnum,
    limit: z.number({
      required_error: 'Limit is required',
    }).positive('Limit must be a positive number'),
  }),
});

export const updateBudgetSchema = z.object({
  body: z.object({
    limit: z.number().positive('Limit must be a positive number').optional(),
  }),
});
