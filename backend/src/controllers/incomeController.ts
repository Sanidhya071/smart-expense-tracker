import { Response, NextFunction } from 'express';
import { Types } from 'mongoose';
import { Income } from '../models/Income';
import { AuthenticatedRequest } from '../types';

// @desc    Get paginated and filtered income history for the logged-in user
// @route   GET /api/income
// @access  Private
export const getIncomes = async (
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

    // Search by Source (case-insensitive regex)
    if (req.query.search) {
      query.source = { $regex: req.query.search as string, $options: 'i' };
    }

    // Filter by Date Range
    if (req.query.startDate || req.query.endDate) {
      query.date = {};
      if (req.query.startDate) {
        query.date.$gte = new Date(req.query.startDate as string);
      }
      if (req.query.endDate) {
        const end = new Date(req.query.endDate as string);
        end.setUTCHours(23, 59, 59, 999);
        query.date.$lte = end;
      }
    }

    const total = await Income.countDocuments(query);
    const incomes = await Income.find(query)
      .sort({ date: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      data: incomes,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new income entry
// @route   POST /api/income
// @access  Private
export const createIncome = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Not authorized' });
      return;
    }

    const { amount, source, date } = req.body;

    const income = await Income.create({
      userId: req.user.id,
      amount,
      source,
      date: date ? new Date(date) : new Date(),
    });

    res.status(201).json({
      success: true,
      data: income,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update an income entry
// @route   PUT /api/income/:id
// @access  Private
export const updateIncome = async (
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
      res.status(400).json({ message: 'Invalid income ID format' });
      return;
    }

    const { amount, source, date } = req.body;

    let income = await Income.findOne({ _id: id, userId: req.user.id });

    if (!income) {
      res.status(404).json({ message: 'Income entry not found or unauthorized' });
      return;
    }

    // Apply updates
    if (amount !== undefined) income.amount = amount;
    if (source !== undefined) income.source = source;
    if (date !== undefined) income.date = new Date(date);

    const updatedIncome = await income.save();

    res.status(200).json({
      success: true,
      data: updatedIncome,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete an income entry
// @route   DELETE /api/income/:id
// @access  Private
export const deleteIncome = async (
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
      res.status(400).json({ message: 'Invalid income ID format' });
      return;
    }

    const result = await Income.deleteOne({ _id: id, userId: req.user.id });

    if (result.deletedCount === 0) {
      res.status(404).json({ message: 'Income entry not found or unauthorized' });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Income entry deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
