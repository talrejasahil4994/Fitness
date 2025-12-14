const express = require('express');
const {
  followTrainer,
  unfollowTrainer,
  getFollowedTrainers,
  checkFollowStatus
} = require('../controllers/followController');
const authenticate = require('../middlewares/auth.middleware');

const router = express.Router();

// POST /api/follow/:trainerId - Follow a trainer
router.post('/:trainerId', authenticate, followTrainer);

// DELETE /api/follow/:trainerId - Unfollow a trainer
router.delete('/:trainerId', authenticate, unfollowTrainer);

// GET /api/follow/following - Get list of followed trainers
router.get('/following', authenticate, getFollowedTrainers);

// GET /api/follow/status/:trainerId - Check follow status
router.get('/status/:trainerId', authenticate, checkFollowStatus);

module.exports = router;
