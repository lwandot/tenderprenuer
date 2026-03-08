import express from 'express';
import axios from 'axios';
import Tender from '../models/Tender.js';

const router = express.Router();

// NOTE: Replace with actual Treasury API endpoint
const TREASURY_API_URL = process.env.TREASURY_API_URL || 'https://api.treasury.example.com';
const TREASURY_API_KEY = process.env.TREASURY_API_KEY;

// Fetch tenders from Treasury API and sync to database
export const syncTendersFromTreasury = async (req, res) => {
  try {
    const response = await axios.get(`${TREASURY_API_URL}/tenders`, {
      headers: {
        'Authorization': `Bearer ${TREASURY_API_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    const tenders = response.data.data || [];

    for (const tenderData of tenders) {
      const existingTender = await Tender.findOne({
        treasuryReferenceId: tenderData.id,
      });

      if (!existingTender) {
        const tender = new Tender({
          tenderNumber: tenderData.tender_number,
          title: tenderData.title,
          description: tenderData.description,
          organOfState: tenderData.organ_of_state,
          category: tenderData.category,
          province: tenderData.province,
          tenderType: tenderData.tender_type,
          closingDate: new Date(tenderData.closing_date),
          briefingSession: {
            dateTime: tenderData.briefing_date_time ? new Date(tenderData.briefing_date_time) : null,
            venue: tenderData.briefing_venue,
          },
          enquiries: {
            contactPerson: tenderData.contact_person,
            email: tenderData.contact_email,
            phone: tenderData.contact_phone,
          },
          documents: tenderData.documents || [],
          status: 'active',
          treasuryReferenceId: tenderData.id,
        });

        await tender.save();
      }
    }

    res.json({
      message: `Successfully synced ${tenders.length} tenders`,
      count: tenders.length,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

router.post('/sync', syncTendersFromTreasury);

export default router;
