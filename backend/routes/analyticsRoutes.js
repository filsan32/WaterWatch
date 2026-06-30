// backend/routes/analyticsRoutes.js
import express from 'express';
import { protect, adminOnly } from '../middleware/auth.js';
import {
  getRevenueAnalytics,
  getUsageAnalytics,
  getIssueAnalytics,
  getKPIs
} from '../controllers/analyticsController.js';

const router = express.Router();

// All analytics routes require admin authentication
router.use(protect, adminOnly);

router.get('/revenue', getRevenueAnalytics);
router.get('/usage', getUsageAnalytics);
router.get('/issues', getIssueAnalytics);
router.get('/kpis', getKPIs);

export default router;