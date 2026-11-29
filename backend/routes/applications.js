const express = require('express');
const Application = require('../models/Application');
const Job = require('../models/Job');
const { auth } = require('../middleware/auth');
const router = express.Router();

router.post('/', auth, async (req, res, next) => {
  try {
    const { jobId } = req.body;
    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: 'Job not found.' });
    const exists = await Application.findOne({ user: req.user._id, job: job._id });
    if (exists) return res.status(409).json({ message: 'You have already applied for this job.' });
    const application = await Application.create({ user: req.user._id, job: job._id });
    await application.populate('job');
    res.status(201).json(application);
  } catch (err) { next(err); }
});

router.get('/mine', auth, async (req, res, next) => {
  try {
    const apps = await Application.find({ user: req.user._id }).populate('job').sort({ createdAt: -1 });
    res.json(apps);
  } catch (err) { next(err); }
});

module.exports = router;
