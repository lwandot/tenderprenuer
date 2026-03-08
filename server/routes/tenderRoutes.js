import express from 'express';
import {
  getTenders,
  getTenderById,
  getFilterOptions,
} from '../controllers/tenderController.js';

const router = express.Router();

router.get('/', getTenders);
router.get('/filters', getFilterOptions);
router.get('/:id', getTenderById);

export default router;
