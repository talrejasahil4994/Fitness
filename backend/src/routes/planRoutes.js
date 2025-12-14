const express = require('express');
const {
  getAllPlans,
  getPlanById,
  createPlan,
  updatePlan,
  deletePlan
} = require('../controllers/planController');
const authenticate = require('../middlewares/auth.middleware');
const requireRole = require('../middlewares/role.middleware');

const router = express.Router();

// GET /api/plans - Get all plans (public preview)
router.get('/', authenticate, getAllPlans);

// GET /api/plans/:id - Get plan details (access control)
router.get('/:id', authenticate, getPlanById);

// POST /api/plans - Create new plan (trainer only)
router.post('/', authenticate, requireRole('trainer'), createPlan);

// PUT /api/plans/:id - Update plan (trainer only)
router.put('/:id', authenticate, requireRole('trainer'), updatePlan);

// DELETE /api/plans/:id - Delete plan (trainer only)
router.delete('/:id', authenticate, requireRole('trainer'), deletePlan);

module.exports = router;
