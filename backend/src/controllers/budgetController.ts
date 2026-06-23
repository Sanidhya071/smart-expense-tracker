import { Response, NextFunction } from 'express';
import { Types } from 'mongoose';
import { Budget } from '../models/Budget';
import { Expense } from '../models/Expense';
import { AuthenticatedRequest } from '../types';

// @desc    Get all budgets for the logged-in user
// @route   GET /api/budgets
// @access  Private
export const getBudgets = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Not authorized' });
      return;
    }

    const budgets = await Budget.find({ userId: req.user.id }).sort({ category: 1 });

    // Compute monthly spent values per category dynamically
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);

    const monthlySpentAgg = await Expense.aggregate([
      {
        $match: {
          userId: new Types.ObjectId(req.user.id),
          date: { $gte: startOfMonth, $lte: endOfMonth }
        }
      },
      {
        $group: {
          _id: '$category',
          totalSpent: { $sum: '$amount' }
        }
      }
    ]);

    const formattedBudgets = budgets.map((b) => {
      const spentMatch = monthlySpentAgg.find((agg: any) => agg._id === b.category);
      return {
        _id: b._id,
        userId: b.userId,
        category: b.category,
        limit: b.limit,
        createdAt: b.createdAt,
        spent: spentMatch ? spentMatch.totalSpent : 0,
      };
    });

    res.status(200).json({
      success: true,
      data: formattedBudgets,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new budget limit for a category
// @route   POST /api/budgets
// @access  Private
export const createBudget = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Not authorized' });
      return;
    }

    const { category, limit } = req.body;

    // Check if a budget for this category already exists for the user
    const existingBudget = await Budget.findOne({ userId: req.user.id, category });
    if (existingBudget) {
      res.status(400).json({
        message: `A budget limit for category "${category}" already exists. Please update the existing budget instead.`,
      });
      return;
    }

    const budget = await Budget.create({
      userId: req.user.id,
      category,
      limit,
    });

    res.status(201).json({
      success: true,
      data: budget,
    });
  } catch (error) {
    // Check for mongoose duplicate key error code 11000 just in case of parallel requests
    if ((error as any).code === 11000) {
      res.status(400).json({
        message: 'A budget limit for this category already exists.',
      });
      return;
    }
    next(error);
  }
};

// @desc    Update a budget limit
// @route   PUT /api/budgets/:id
// @access  Private
export const updateBudget = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Not authorized' });
      return;
    }

    const { id } = req.params;

    if (!Types.ObjectId.isValid(id)) {
      res.status(400).json({ message: 'Invalid budget ID format' });
      return;
    }

    const { limit } = req.body;

    let budget = await Budget.findOne({ _id: id, userId: req.user.id });

    if (!budget) {
      res.status(404).json({ message: 'Budget limit entry not found or unauthorized' });
      return;
    }

    if (limit !== undefined) budget.limit = limit;

    const updatedBudget = await budget.save();

    res.status(200).json({
      success: true,
      data: updatedBudget,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a budget limit
// @route   DELETE /api/budgets/:id
// @access  Private
export const deleteBudget = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Not authorized' });
      return;
    }

    const { id } = req.params;

    if (!Types.ObjectId.isValid(id)) {
      res.status(400).json({ message: 'Invalid budget ID format' });
      return;
    }

    const result = await Budget.deleteOne({ _id: id, userId: req.user.id });

    if (result.deletedCount === 0) {
      res.status(404).json({ message: 'Budget limit entry not found or unauthorized' });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Budget limit entry deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
