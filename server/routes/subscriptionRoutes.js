import express from 'express';
import {
  subscribe,
  unsubscribe,
  getSubscription,
  updateSubscription,
} from '../controllers/subscriptionController.js';

const router = express.Router();

router.post('/subscribe', subscribe);
router.post('/unsubscribe', unsubscribe);
router.get('/', getSubscription);
router.put('/', updateSubscription);

export default router;
