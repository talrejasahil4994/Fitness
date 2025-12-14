const express = require('express');
const { getFeed } = require('../controllers/feedController');
const authenticate = require('../middlewares/auth.middleware');

const router = express.Router();

// GET /api/feed - Get personalized feed
router.get('/', authenticate, getFeed);

module.exports = router;
