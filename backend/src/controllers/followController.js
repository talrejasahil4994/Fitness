const pool = require('../config/db');
const { successResponse, errorResponse } = require('../utils/response.util');

/**
 * Follow a trainer
 */
async function followTrainer(req, res, next) {
  try {
    const { trainerId } = req.params;
    const userId = req.user.id;
    
    // Prevent following yourself
    if (userId === parseInt(trainerId)) {
      return errorResponse(res, 400, 'You cannot follow yourself');
    }
    
    // Check if trainer exists and is actually a trainer
    const trainerQuery = 'SELECT * FROM users WHERE id = $1 AND role = $2';
    const trainerResult = await pool.query(trainerQuery, [trainerId, 'trainer']);
    
    if (trainerResult.rows.length === 0) {
      return errorResponse(res, 404, 'Trainer not found');
    }
    
    // Check if already following
    const checkQuery = 'SELECT * FROM follows WHERE user_id = $1 AND trainer_id = $2';
    const checkResult = await pool.query(checkQuery, [userId, trainerId]);
    
    if (checkResult.rows.length > 0) {
      return errorResponse(res, 400, 'Already following this trainer');
    }
    
    // Create follow relationship
    const insertQuery = `
      INSERT INTO follows (user_id, trainer_id)
      VALUES ($1, $2)
      RETURNING *
    `;
    
    const result = await pool.query(insertQuery, [userId, trainerId]);
    
    return successResponse(res, 201, 'Trainer followed successfully', result.rows[0]);
  } catch (error) {
    next(error);
  }
}

/**
 * Unfollow a trainer
 */
async function unfollowTrainer(req, res, next) {
  try {
    const { trainerId } = req.params;
    const userId = req.user.id;
    
    const query = 'DELETE FROM follows WHERE user_id = $1 AND trainer_id = $2 RETURNING *';
    const result = await pool.query(query, [userId, trainerId]);
    
    if (result.rows.length === 0) {
      return errorResponse(res, 404, 'You are not following this trainer');
    }
    
    return successResponse(res, 200, 'Trainer unfollowed successfully');
  } catch (error) {
    next(error);
  }
}

/**
 * Get list of followed trainers
 */
async function getFollowedTrainers(req, res, next) {
  try {
    const userId = req.user.id;
    
    const query = `
      SELECT 
        u.id,
        u.name,
        u.email,
        u.bio,
        f.followed_at,
        COUNT(fp.id) as plan_count
      FROM follows f
      JOIN users u ON f.trainer_id = u.id
      LEFT JOIN fitness_plans fp ON u.id = fp.trainer_id
      WHERE f.user_id = $1
      GROUP BY u.id, u.name, u.email, u.bio, f.followed_at
      ORDER BY f.followed_at DESC
    `;
    
    const result = await pool.query(query, [userId]);
    
    return successResponse(res, 200, 'Followed trainers fetched successfully', result.rows);
  } catch (error) {
    next(error);
  }
}

/**
 * Check if user is following a specific trainer
 */
async function checkFollowStatus(req, res, next) {
  try {
    const { trainerId } = req.params;
    const userId = req.user.id;
    
    const query = 'SELECT * FROM follows WHERE user_id = $1 AND trainer_id = $2';
    const result = await pool.query(query, [userId, trainerId]);
    
    return successResponse(res, 200, 'Follow status checked', {
      isFollowing: result.rows.length > 0
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  followTrainer,
  unfollowTrainer,
  getFollowedTrainers,
  checkFollowStatus
};
