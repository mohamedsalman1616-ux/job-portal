const express = require('express');
const router = express.Router();
const Company = require('../models/Company');
const Job = require('../models/Job');

// GET /api/companies - list with search & pagination
router.get('/', async (req, res) => {
  try {
    const { search, industry, page = 1, limit = 24 } = req.query;
    const query = {};

    if (search && search.trim()) {
      const re = new RegExp(search.trim(), 'i');
      query.$or = [{ name: re }, { industry: re }, { headquarters: re }];
    }
    if (industry) query.industry = industry;

    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.min(Math.max(parseInt(limit, 10) || 24, 1), 100);

    const [companies, total] = await Promise.all([
      Company.find(query)
        .sort('name')
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum)
        .lean(),
      Company.countDocuments(query),
    ]);

    // attach active job counts
    const companyIds = companies.map((c) => c._id);
    const counts = await Job.aggregate([
      { $match: { company: { $in: companyIds } } },
      { $group: { _id: '$company', count: { $sum: 1 } } },
    ]);
    const countMap = Object.fromEntries(counts.map((c) => [String(c._id), c.count]));
    const companiesWithCounts = companies.map((c) => ({
      ...c,
      openJobs: countMap[String(c._id)] || 0,
    }));

    res.json({
      companies: companiesWithCounts,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum) || 1,
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch companies', error: err.message });
  }
});

// GET /api/companies/industries
router.get('/industries', async (req, res) => {
  try {
    const industries = await Company.distinct('industry');
    res.json(industries.sort());
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch industries', error: err.message });
  }
});

// GET /api/companies/:id
router.get('/:id', async (req, res) => {
  try {
    const company = await Company.findById(req.params.id).lean();
    if (!company) return res.status(404).json({ message: 'Company not found' });
    const jobs = await Job.find({ company: company._id }).sort('-postedDate').lean();
    res.json({ company, jobs });
  } catch (err) {
    res.status(400).json({ message: 'Invalid company id', error: err.message });
  }
});

module.exports = router;
