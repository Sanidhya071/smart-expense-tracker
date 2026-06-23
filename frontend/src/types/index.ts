export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export type CategoryType = 'Food' | 'Travel' | 'Education' | 'Entertainment' | 'Shopping' | 'Health' | 'Other';

export interface Expense {
  _id: string;
  userId: string;
  amount: number;
  category: CategoryType;
  description?: string;
  date: string;
  createdAt: string;
}

export interface Income {
  _id: string;
  userId: string;
  amount: number;
  source: string;
  date: string;
  createdAt: string;
}

export interface Budget {
  _id: string;
  userId: string;
  category: CategoryType;
  limit: number;
  createdAt: string;
}

export interface CategoryBreakdownItem {
  name: string;
  value: number;
  color: string;
}

export interface MonthlyTrendItem {
  name: string;
  income: number;
  expense: number;
}

export interface RecentTransaction {
  id: string;
  type: 'expense' | 'income';
  amount: number;
  category?: CategoryType;
  source?: string;
  description?: string;
  date: string;
}

export interface DashboardData {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  budgetUtilization: number;
  categoryBreakdown: CategoryBreakdownItem[];
  monthlyTrend: MonthlyTrendItem[];
  recentTransactions: RecentTransaction[];
}
