const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const planRoutes = require('./routes/planRoutes');
const subscriptionRoutes = require('./routes/subscriptionRoutes');
const followRoutes = require('./routes/followRoutes');
const trainerRoutes = require('./routes/trainerRoutes');
const feedRoutes = require('./routes/feedRoutes');
const errorHandler = require('./middlewares/error.middelware');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'FitPlanHub API is running',
    version: '1.0.0'
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/plans', planRoutes);
app.use('/api/subscriptions', subscriptionRoutes);
app.use('/api/follow', followRoutes);
app.use('/api/trainers', trainerRoutes);
app.use('/api/feed', feedRoutes);

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

module.exports = app;
