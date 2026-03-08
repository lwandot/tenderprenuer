import mongoose from 'mongoose';

const tenderSchema = new mongoose.Schema(
  {
    tenderNumber: {
      type: String,
      required: true,
      unique: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: String,
    organOfState: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    province: String,
    tenderType: String,
    closingDate: Date,
    briefingSession: {
      dateTime: Date,
      venue: String,
    },
    enquiries: {
      contactPerson: String,
      email: String,
      phone: String,
    },
    documents: [
      {
        name: String,
        url: String,
        fileSize: String,
      },
    ],
    status: {
      type: String,
      enum: ['active', 'closed', 'awarded'],
      default: 'active',
    },
    treasuryReferenceId: String,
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

// Index for frequently filtered fields
tenderSchema.index({ organOfState: 1, category: 1, province: 1, status: 1 });
tenderSchema.index({ closingDate: 1 });

export default mongoose.model('Tender', tenderSchema);
