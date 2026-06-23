import { Router } from 'express';
import { protect } from '../middlewares/authMiddleware';
import { validate } from '../middlewares/validationMiddleware';
import {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
} from '../controllers/expenseController';
import { createExpenseSchema, updateExpenseSchema } from '../utils/validationSchemas';

const router = Router();

// Secure all expense endpoints using JWT auth cookie check
router.use(protect as any);

router.get('/', getExpenses as any);
router.post('/', validate(createExpenseSchema), createExpense as any);
router.put('/:id', validate(updateExpenseSchema), updateExpense as any);
router.delete('/:id', deleteExpense as any);

export default router;
export const expenseRoutes = router;
