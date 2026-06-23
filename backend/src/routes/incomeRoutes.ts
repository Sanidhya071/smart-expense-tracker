import { Router } from 'express';
import { protect } from '../middlewares/authMiddleware';
import { validate } from '../middlewares/validationMiddleware';
import {
  getIncomes,
  createIncome,
  updateIncome,
  deleteIncome,
} from '../controllers/incomeController';
import { createIncomeSchema, updateIncomeSchema } from '../utils/validationSchemas';

const router = Router();

// Secure all income endpoints using JWT auth cookie check
router.use(protect as any);

router.get('/', getIncomes as any);
router.post('/', validate(createIncomeSchema), createIncome as any);
router.put('/:id', validate(updateIncomeSchema), updateIncome as any);
router.delete('/:id', deleteIncome as any);

export default router;
export const incomeRoutes = router;
