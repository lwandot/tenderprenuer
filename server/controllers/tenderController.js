import Tender from '../models/Tender.js';

// Get all active tenders with filters
export const getTenders = async (req, res) => {
  try {
    const { category, organ, province, status = 'active', page = 1, limit = 20 } = req.query;
    
    let query = { status };

    if (category) query.category = category;
    if (organ) query.organOfState = organ;
    if (province) query.province = province;

    const skip = (page - 1) * limit;
    
    const tenders = await Tender.find(query)
      .sort({ closingDate: 1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Tender.countDocuments(query);

    res.json({
      data: tenders,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single tender by ID
export const getTenderById = async (req, res) => {
  try {
    const tender = await Tender.findById(req.params.id);
    if (!tender) {
      return res.status(404).json({ error: 'Tender not found' });
    }
    res.json(tender);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get filter options
export const getFilterOptions = async (req, res) => {
  try {
    const categories = await Tender.distinct('category', { status: 'active' });
    const organs = await Tender.distinct('organOfState', { status: 'active' });
    const provinces = await Tender.distinct('province', { status: 'active' });

    res.json({
      categories: categories.filter(Boolean),
      organs: organs.filter(Boolean),
      provinces: provinces.filter(Boolean),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
