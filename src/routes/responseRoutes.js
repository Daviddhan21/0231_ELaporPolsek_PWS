import { Router } from 'express';
import {
  getResponsesByReport,
  createResponse,
  updateResponse,
  deleteResponse,
} from '../controllers/responseController.js';
import { authenticate } from '../middlewares/authMiddleware.js';
import { authorize } from '../middlewares/roleMiddleware.js';

const router = Router();

router.use(authenticate);

router.get('/report/:report_id', getResponsesByReport);
router.post('/', authorize('OFFICER'), createResponse);
router.put('/:id', authorize('OFFICER'), updateResponse);
router.delete('/:id', authorize('OFFICER'), deleteResponse);

export default router;