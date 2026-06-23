import { Router } from 'express';
import { getDashboardData } from '../controllers/dashboardController';
import { protect } from '../middlewares/authMiddleware';

const router = Router();

router.get('/', protect as any, getDashboardData as any);

export default router;
export const dashboardRoutes = router;
