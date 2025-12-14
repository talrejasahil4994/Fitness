const express = require('express');
const { getTrainerProfile, getAllTrainers } = require('../controllers/trainerController');
const authenticate = require('../middlewares/auth.middleware');

const router = express.Router();

// GET /api/trainers - Get all trainers
router.get('/', authenticate, getAllTrainers);

// GET /api/trainers/:id - Get trainer profile
router.get('/:id', authenticate, getTrainerProfile);

module.exports = router;
