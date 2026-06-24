const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const Company = require('../models/Company');

// GET /api/jobs - list with search, filters, pagination
router.get('/', async (req, res) => {
  try {
    const {
      search,
      role,
      city,
      category,
      employmentType,
      workMode,
      company,
      page = 1,
      limit = 20,
      sort = '-postedDate',
    } = req.query;

    const query = {};

    if (search && search.trim()) {
      const re = new RegExp(search.trim(), 'i');
      query.$or = [
        { title: re },
        { companyName: re },
        { skills: re },
        { role: re },
      ];
    }

    if (role) query.role = role;
    if (city) query.city = city;
    if (category) query.category = category;
    if (employmentType) query.employmentType = employmentType;
    if (workMode) query.workMode = workMode;
    if (company) query.companyName = company;

    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.min(Math.max(parseInt(limit, 10) || 20, 1), 100);

    const [jobs, total] = await Promise.all([
      Job.find(query)
        .sort(sort)
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum)
        .lean(),
      Job.countDocuments(query),
    ]);

    res.json({
      jobs,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum) || 1,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch jobs', error: err.message });
  }
});

// GET /api/jobs/meta - distinct values for filter dropdowns
router.get('/meta', async (req, res) => {
  try {
    const [roles, cities, companies] = await Promise.all([
      Job.distinct('role'),
      Job.distinct('city'),
      Job.distinct('companyName'),
    ]);
    res.json({
      roles: roles.sort(),
      cities: cities.sort(),
      companies: companies.sort(),
      categories: ['Fresher', 'Walk-in', 'International', 'Experienced'],
      employmentTypes: ['Full-time', 'Part-time', 'Internship', 'Contract'],
      workModes: ['On-site', 'Remote', 'Hybrid'],
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch meta', error: err.message });
  }
});

// GET /api/jobs/stats - counts for homepage ticker
router.get('/stats', async (req, res) => {
  try {
    const [totalJobs, totalCompanies, cities, fresherJobs, walkInJobs, internationalJobs] = await Promise.all([
      Job.countDocuments(),
      Company.countDocuments(),
      Job.distinct('city'),
      Job.countDocuments({ category: 'Fresher' }),
      Job.countDocuments({ category: 'Walk-in' }),
      Job.countDocuments({ category: 'International' }),
    ]);
    res.json({
      totalJobs,
      totalCompanies,
      totalCities: cities.length,
      fresherJobs,
      walkInJobs,
      internationalJobs,
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch stats', error: err.message });
  }
});

// GET /api/jobs/:id
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('company').lean();
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (err) {
    res.status(400).json({ message: 'Invalid job id', error: err.message });
  }
});

// POST /api/jobs - create new job (Post a Job page)
router.post('/', async (req, res) => {
  try {
    const body = req.body;

    let companyDoc = await Company.findOne({ name: body.companyName });
    if (!companyDoc) {
      companyDoc = await Company.create({
        name: body.companyName,
        slug: body.companyName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        industry: body.industry || 'General',
        headquarters: body.city || 'Not specified',
        about: `${body.companyName} is hiring through Salman College Placement Cell.`,
        hiringSince: new Date().getFullYear(),
      });
    }

    const job = await Job.create({
      title: body.title,
      company: companyDoc._id,
      companyName: companyDoc.name,
      role: body.role,
      category: body.category,
      employmentType: body.employmentType,
      workMode: body.workMode,
      city: body.city,
      country: body.country || 'India',
      isInternational: body.category === 'International',
      description: body.description,
      responsibilities: body.responsibilities || [],
      qualifications: body.qualifications || [],
      skills: body.skills || [],
      experience: body.experience || 'Freshers welcome',
      salaryMin: body.salaryMin,
      salaryMax: body.salaryMax,
      salaryCurrency: body.salaryCurrency || 'INR',
      applicationDeadline: body.applicationDeadline,
      vacancies: body.vacancies || 1,
      applyLink: body.applyLink || '',
      walkInDetails: body.walkInDetails || '',
    });

    res.status(201).json(job);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'Failed to create job', error: err.message });
  }
});

module.exports = router;
