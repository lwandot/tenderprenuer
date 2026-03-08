import Subscription from '../models/Subscription.js';
import { sendNotificationToSubscription } from '../config/onesignal.js';

// Subscribe to notifications
export const subscribe = async (req, res) => {
  try {
    const { email, onesignalPlayerId, filters } = req.body;

    if (!email || !onesignalPlayerId) {
      return res.status(400).json({ error: 'Email and OneSignal Player ID required' });
    }

    let subscription = await Subscription.findOne({ email });

    if (subscription) {
      subscription.onesignalPlayerId = onesignalPlayerId;
      subscription.filters = filters;
      subscription.isActive = true;
    } else {
      subscription = new Subscription({
        email,
        onesignalPlayerId,
        filters,
        isActive: true,
      });
    }

    await subscription.save();
    res.status(201).json({ message: 'Subscribed successfully', subscription });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Unsubscribe from notifications
export const unsubscribe = async (req, res) => {
  try {
    const { email } = req.body;

    await Subscription.updateOne({ email }, { isActive: false });
    res.json({ message: 'Unsubscribed successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get subscription details
export const getSubscription = async (req, res) => {
  try {
    const { email } = req.query;

    const subscription = await Subscription.findOne({ email });
    if (!subscription) {
      return res.status(404).json({ error: 'Subscription not found' });
    }

    res.json(subscription);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update subscription filters
export const updateSubscription = async (req, res) => {
  try {
    const { email, filters } = req.body;

    const subscription = await Subscription.findOneAndUpdate(
      { email },
      { filters },
      { new: true }
    );

    if (!subscription) {
      return res.status(404).json({ error: 'Subscription not found' });
    }

    res.json(subscription);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
