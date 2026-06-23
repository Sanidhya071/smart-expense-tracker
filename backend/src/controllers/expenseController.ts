import { Response, NextFunction } from 'express';
import { Types } from 'mongoose';
import { Expense } from '../models/Expense';
import { AuthenticatedRequest } from '../types';

// @desc    Get paginated and filtered expenses for the logged-in user
// @route   GET /api/expenses
// @access  Private
export const getExpenses = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Not authorized' });
      return;
    }

    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const query: any = { userId: req.user.id };

    // Filter by Category
    if (req.query.category && req.query.category !== 'All') {
      query.category = req.query.category;
    }

    // Search query (case-insensitive regex on description or category)
    if (req.query.search) {
      const searchRegex = new RegExp(req.query.search as string, 'i');
      query.$or = [
        { description: { $regex: searchRegex } },
        { category: { $regex: searchRegex } }
      ];
    }

    // Filter by Date Range
    if (req.query.startDate || req.query.endDate) {
      query.date = {};
      if (req.query.startDate) {
        query.date.$gte = new Date(req.query.startDate as string);
      }
      if (req.query.endDate) {
        // Adjust end date to capture the full day (e.g. 23:59:59.999)
        const end = new Date(req.query.endDate as string);
        end.setUTCHours(23, 59, 59, 999);
        query.date.$lte = end;
      }
    }

    // Fetch matching expenses and total count for pagination math
    const total = await Expense.countDocuments(query);
    const expenses = await Expense.find(query)
      .sort({ date: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      data: expenses,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new expense entry
// @route   POST /api/expenses
// @access  Private
export const createExpense = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Not authorized' });
      return;
    }

    const { amount, category, description, date } = req.body;

    const expense = await Expense.create({
      userId: req.user.id,
      amount,
      category,
      description,
      date: date ? new Date(date) : new Date(),
    });

    res.status(201).json({
      success: true,
      data: expense,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update an expense entry
// @route   PUT /api/expenses/:id
// @access  Private
export const updateExpense = async (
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
      res.status(400).json({ message: 'Invalid expense ID format' });
      return;
    }

    const { amount, category, description, date } = req.body;

    // Retrieve expense first to confirm ownership
    let expense = await Expense.findOne({ _id: id, userId: req.user.id });

    if (!expense) {
      res.status(404).json({ message: 'Expense entry not found or unauthorized' });
      return;
    }

    // Apply updates
    if (amount !== undefined) expense.amount = amount;
    if (category !== undefined) expense.category = category;
    if (description !== undefined) expense.description = description;
    if (date !== undefined) expense.date = new Date(date);

    const updatedExpense = await expense.save();

    res.status(200).json({
      success: true,
      data: updatedExpense,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete an expense entry
// @route   DELETE /api/expenses/:id
// @access  Private
export const deleteExpense = async (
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
      res.status(400).json({ message: 'Invalid expense ID format' });
      return;
    }

    const result = await Expense.deleteOne({ _id: id, userId: req.user.id });

    if (result.deletedCount === 0) {
      res.status(404).json({ message: 'Expense entry not found or unauthorized' });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Expense entry deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
