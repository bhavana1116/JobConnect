require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const authRoutes = require('./routes/auth');
const jobRoutes = require('./routes/jobs');
const applicationRoutes = require('./routes/applications');
const adminRoutes = require('./routes/admin');

// Set fallback environment variables if not provided
process.env.JWT_SECRET = process.env.JWT_SECRET || 'jobconnect_super_secret_jwt_key_2026_x89f';
const mongoUri = process.env.MONGODB_URI || 'mongodb+srv://bhavanapoliparthi16_db_user:rQuPn4wVASL2aYEz@cluster0.4z3ilgz.mongodb.net/jobconnect?retryWrites=true&w=majority';

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'JobConnect API' }));
app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/admin', adminRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  if (err.code === 11000) return res.status(409).json({ message: 'That record already exists.' });
  if (err.name === 'CastError') return res.status(400).json({ message: 'Invalid ID.' });
  if (err.name === 'ValidationError') return res.status(400).json({ message: err.message });
  res.status(500).json({ message: 'Server error. Check the backend terminal.' });
});

const port = Number(process.env.PORT || 5000);
async function start() {
  console.log(`Starting JobConnect API on port ${port}...`);
  await mongoose.connect(mongoUri);
  console.log('Connected to MongoDB successfully!');
  if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
    const email = process.env.ADMIN_EMAIL.toLowerCase().trim();
    const exists = await User.findOne({ email });
    if (!exists) {
      const password = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12);
      await User.create({ name: process.env.ADMIN_NAME || 'JobConnect Admin', email, password, role: 'admin' });
      console.log(`Admin account created for ${email}`);
    } else if (exists.role !== 'admin') {
      exists.role = 'admin';
      await exists.save();
      console.log(`Existing account promoted to admin: ${email}`);
    }
  }
  app.listen(port, '0.0.0.0', () => console.log(`JobConnect API running on port ${port}`));
}
start().catch(err => {
  console.error('Startup failed:', err);
  process.exit(1);
});
