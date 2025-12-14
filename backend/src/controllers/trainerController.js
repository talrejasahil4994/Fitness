const pool = require('../config/db');
const { successResponse, errorResponse } = require('../utils/response.util');

/**
 * Get trainer profile with their plans
 */
async function getTrainerProfile(req, res, next) {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    
    // Get trainer info
    const trainerQuery = 'SELECT id, name, email, bio, created_at FROM users WHERE id = $1 AND role = $2';
    const trainerResult = await pool.query(trainerQuery, [id, 'trainer']);
    
    if (trainerResult.rows.length === 0) {
      return errorResponse(res, 404, 'Trainer not found');
    }
    
    const trainer = trainerResult.rows[0];
    
    // Get trainer's plans
    const plansQuery = `
      SELECT id, title, description, price, duration, created_at
      FROM fitness_plans
      WHERE trainer_id = $1
      ORDER BY created_at DESC
    `;
    const plansResult = await pool.query(plansQuery, [id]);
    
    // Check if user is following this trainer
    const followQuery = 'SELECT * FROM follows WHERE user_id = $1 AND trainer_id = $2';
    const followResult = await pool.query(followQuery, [userId, id]);
    
    trainer.plans = plansResult.rows;
    trainer.isFollowing = followResult.rows.length > 0;
    trainer.planCount = plansResult.rows.length;
    
    return successResponse(res, 200, 'Trainer profile fetched successfully', trainer);
  } catch (error) {
    next(error);
  }
}

/**
 * Get all trainers
 */
async function getAllTrainers(req, res, next) {
  try {
    // Ensure userId is distinct null if not present, to avoid 'undefined' binding error
    const userId = (req.user && req.user.id) ? req.user.id : null;

    const query = `
      SELECT 
        u.id, 
        u.name, 
        u.email, 
        u.bio, 
        u.created_at,
        (SELECT COUNT(*) FROM fitness_plans WHERE trainer_id = u.id) as plan_count,
        CASE 
          WHEN $1::int IS NOT NULL THEN EXISTS(SELECT 1 FROM follows WHERE user_id = $1 AND trainer_id = u.id)
          ELSE false
        END as is_following
      FROM users u 
      WHERE u.role = 'trainer'
      ORDER BY u.created_at DESC
    `;
    
    const result = await pool.query(query, [userId]);
    
    return successResponse(res, 200, 'Trainers fetched successfully', result.rows);
  } catch (error) {
    console.error('Error in getAllTrainers:', error);
    next(error);
  }
}

module.exports = {
  getTrainerProfile,
  getAllTrainers
};
