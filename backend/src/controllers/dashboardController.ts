import { Response, NextFunction } from 'express';
import { Types } from 'mongoose';
import { Expense } from '../models/Expense';
import { Income } from '../models/Income';
import { Budget } from '../models/Budget';
import { AuthenticatedRequest } from '../types';

// @desc    Get real dashboard summary statistics and trends using aggregation pipelines
// @route   GET /api/dashboard
// @access  Private
export const getDashboardData = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Not authorized' });
      return;
    }

    const userIdObj = new Types.ObjectId(req.user.id);

    // 1. Aggregate Total Income
    const totalIncomeResult = await Income.aggregate([
      { $match: { userId: userIdObj } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    const totalIncome = totalIncomeResult[0]?.total || 0;

    // 2. Aggregate Total Expense
    const totalExpenseResult = await Expense.aggregate([
      { $match: { userId: userIdObj } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    const totalExpense = totalExpenseResult[0]?.total || 0;

    // 3. Balance Calculation
    const balance = totalIncome - totalExpense;

    // 4. Category-wise Expense Distribution Aggregation
    const categoryColors: Record<string, string> = {
      Food: '#3B82F6',        // Blue
      Travel: '#10B981',      // Emerald
      Education: '#6366F1',   // Indigo
      Entertainment: '#F59E0B', // Amber
      Shopping: '#EC4899',      // Pink
      Health: '#EF4444',        // Red
      Other: '#8B5CF6'          // Purple
    };

    const categoryBreakdown = await Expense.aggregate([
      { $match: { userId: userIdObj } },
      { $group: { _id: '$category', value: { $sum: '$amount' } } },
      { $project: { _id: 0, name: '$_id', value: 1 } },
      { $sort: { value: -1 } }
    ]);

    const formattedCategoryBreakdown = categoryBreakdown.map(item => ({
      name: item.name,
      value: item.value,
      color: categoryColors[item.name] || '#64748B' // slate fallback
    }));

    // 5. Budget Utilization in the Current Month
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);

    const budgets = await Budget.find({ userId: req.user.id });
    const totalBudgetLimit = budgets.reduce((acc, curr) => acc + curr.limit, 0);

    let budgetUtilization = 0;
    if (totalBudgetLimit > 0) {
      const budgetCategories = budgets.map(b => b.category);
      const currentMonthExpenses = await Expense.aggregate([
        {
          $match: {
            userId: userIdObj,
            category: { $in: budgetCategories },
            date: { $gte: startOfMonth, $lte: endOfMonth }
          }
        },
        { $group: { _id: null, totalSpent: { $sum: '$amount' } } }
      ]);
      const totalSpentInCategories = currentMonthExpenses[0]?.totalSpent || 0;
      budgetUtilization = Math.round((totalSpentInCategories / totalBudgetLimit) * 100);
    }

    // 6. Monthly Trend Aggregation (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
    sixMonthsAgo.setDate(1);
    sixMonthsAgo.setHours(0, 0, 0, 0);

    const expenseTrend = await Expense.aggregate([
      {
        $match: {
          userId: userIdObj,
          date: { $gte: sixMonthsAgo }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$date' },
            month: { $month: '$date' }
          },
          total: { $sum: '$amount' }
        }
      }
    ]);

    const incomeTrend = await Income.aggregate([
      {
        $match: {
          userId: userIdObj,
          date: { $gte: sixMonthsAgo }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$date' },
            month: { $month: '$date' }
          },
          total: { $sum: '$amount' }
        }
      }
    ]);

    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthlyTrend: any[] = [];

    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const year = d.getFullYear();
      const month = d.getMonth() + 1; // 1-indexed for aggregation output
      const name = monthNames[d.getMonth()];

      const expMatch = expenseTrend.find(t => t._id.year === year && t._id.month === month);
      const incMatch = incomeTrend.find(t => t._id.year === year && t._id.month === month);

      monthlyTrend.push({
        name,
        income: incMatch ? incMatch.total : 0,
        expense: expMatch ? expMatch.total : 0
      });
    }

    // 7. Recent Transactions (combining last 5 expenses and last 5 incomes)
    const recentExpenses = await Expense.find({ userId: req.user.id })
      .sort({ date: -1, createdAt: -1 })
      .limit(5);

    const recentIncomes = await Income.find({ userId: req.user.id })
      .sort({ date: -1, createdAt: -1 })
      .limit(5);

    const combined = [
      ...recentExpenses.map(e => ({
        id: e._id.toString(),
        type: 'expense' as const,
        amount: e.amount,
        category: e.category,
        description: e.description || '',
        date: e.date.toISOString().split('T')[0]
      })),
      ...recentIncomes.map(i => ({
        id: i._id.toString(),
        type: 'income' as const,
        amount: i.amount,
        source: i.source,
        date: i.date.toISOString().split('T')[0]
      }))
    ];

    combined.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    const recentTransactions = combined.slice(0, 5);

    res.status(200).json({
      success: true,
      data: {
        totalIncome,
        totalExpense,
        balance,
        budgetUtilization,
        categoryBreakdown: formattedCategoryBreakdown,
        monthlyTrend,
        recentTransactions
      }
    });
  } catch (error) {
    next(error);
  }
};
