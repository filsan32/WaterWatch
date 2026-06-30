import express from 'express';
import { 
  getIssues, 
  createIssue, 
  getIssue, 
  updateIssueStatus,
  testSimple 
} from '../controllers/issueController.js';
import { protect } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// All routes require authentication
router.use(protect);

// These specific routes must come BEFORE the /:id route
router.get('/', getIssues);
// POST a new issue
router.post('/', upload.array('photos', 5), createIssue);
router.post('/test-simple', testSimple);

// The :id route should be LAST
router.get('/:id', getIssue);
router.put('/:id/status', updateIssueStatus);

router.patch('/:id/status', protect,  updateIssueStatus);
router.put('/:id/status', protect,  updateIssueStatus);





export default router;





