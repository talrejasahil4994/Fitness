const express = require('express');
const { subscribeToPlan, getMyPlans } = require('../controllers/subscriptionController');
const authenticate = require('../middlewares/auth.middleware');

const router = express.Router();

// POST /api/subscriptions/:planId - Subscribe to a plan
router.post('/:planId', authenticate, subscribeToPlan);

// GET /api/subscriptions/my-plans - Get user's subscribed plans
router.get('/my-plans', authenticate, getMyPlans);

module.exports = router;
