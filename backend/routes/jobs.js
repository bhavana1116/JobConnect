const express = require('express');
const Job = require('../models/Job');
const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.category && req.query.category !== 'All') filter.category = req.query.category;
    if (req.query.search) {
      const safe = String(req.query.search).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = ['title', 'company', 'location', 'category', 'description'].map(key => ({ [key]: { $regex: safe, $options: 'i' } }));
    }
    const jobs = await Job.find(filter).sort({ createdAt: -1 }).limit(200);
    res.json(jobs);
  } catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found.' });
    res.json(job);
  } catch (err) { next(err); }
});

module.exports = router;
