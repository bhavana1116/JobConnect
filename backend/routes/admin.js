const express = require('express');
const Job = require('../models/Job');
const Application = require('../models/Application');
const { auth, adminOnly } = require('../middleware/auth');
const router = express.Router();

router.use(auth, adminOnly);

router.get('/jobs', async (req, res, next) => {
  try { res.json(await Job.find().sort({ createdAt: -1 })); } catch (err) { next(err); }
});
router.post('/jobs', async (req, res, next) => {
  try {
    const { title, company, location, type, salary, category, description, requirements } = req.body;
    if (![title, company, location, salary, description].every(v => typeof v === 'string' && v.trim())) {
      return res.status(400).json({ message: 'Title, company, location, salary and description are required.' });
    }
    const job = await Job.create({ title, company, location, type, salary, category, description, requirements: Array.isArray(requirements) ? requirements : [] });
    res.status(201).json(job);
  } catch (err) { next(err); }
});
router.delete('/jobs/:id', async (req, res, next) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found.' });
    await Application.deleteMany({ job: job._id });
    res.json({ message: 'Job and related applications deleted.' });
  } catch (err) { next(err); }
});
router.get('/applications', async (req, res, next) => {
  try {
    const apps = await Application.find().populate('job').populate('user', 'name email').sort({ createdAt: -1 });
    res.json(apps.map(a => ({ ...a.toObject(), applicant: a.user ? { name: a.user.name, email: a.user.email } : null })));
  } catch (err) { next(err); }
});
router.patch('/applications/:id', async (req, res, next) => {
  try {
    const allowed = ['Pending', 'Reviewed', 'Shortlisted', 'Rejected', 'Accepted'];
    if (!allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid application status.' });
    const app = await Application.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true }).populate('job');
    if (!app) return res.status(404).json({ message: 'Application not found.' });
    res.json(app);
  } catch (err) { next(err); }
});
module.exports = router;
