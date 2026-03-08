import mongoose from 'mongoose';

const subscriptionSchema = new mongoose.Schema(
  {
    userId: String,
    email: String,
    onesignalPlayerId: String,
    filters: {
      categories: [String],
      organs: [String],
      provinces: [String],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

subscriptionSchema.index({ email: 1, onesignalPlayerId: 1 });

export default mongoose.model('Subscription', subscriptionSchema);
