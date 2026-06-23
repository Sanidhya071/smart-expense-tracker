import { Router } from 'express';
import { protect } from '../middlewares/authMiddleware';
import { validate } from '../middlewares/validationMiddleware';
import {
  getBudgets,
  createBudget,
  updateBudget,
  deleteBudget,
} from '../controllers/budgetController';
import { createBudgetSchema, updateBudgetSchema } from '../utils/validationSchemas';

const router = Router();

// Secure all budget endpoints using JWT auth cookie check
router.use(protect as any);

router.get('/', getBudgets as any);
router.post('/', validate(createBudgetSchema), createBudget as any);
router.put('/:id', validate(updateBudgetSchema), updateBudget as any);
router.delete('/:id', deleteBudget as any);

export default router;
export const budgetRoutes = router;
