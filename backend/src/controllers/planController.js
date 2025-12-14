const pool = require('../config/db');
const { successResponse, errorResponse } = require('../utils/response.util');

/**
 * Get all fitness plans with preview information
 */
async function getAllPlans(req, res, next) {
  try {
    const query = `
      SELECT 
        fp.id, 
        fp.title, 
        fp.description, 
        fp.price, 
        fp.duration,
        fp.created_at,
        u.id as trainer_id,
        u.name as trainer_name
      FROM fitness_plans fp
      JOIN users u ON fp.trainer_id = u.id
      ORDER BY fp.created_at DESC
    `;
    
    const result = await pool.query(query);
    
    return successResponse(res, 200, 'Plans fetched successfully', result.rows);
  } catch (error) {
    next(error);
  }
}

/**
 * Get single plan details with access control
 */
async function getPlanById(req, res, next) {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    
    // Check if user has subscribed to this plan
    const subscriptionQuery = `
      SELECT * FROM subscriptions 
      WHERE user_id = $1 AND plan_id = $2
    `;
    const subResult = await pool.query(subscriptionQuery, [userId, id]);
    const hasAccess = subResult.rows.length > 0;
    
    // Get plan details
    let query;
    if (hasAccess || req.user.role === 'trainer') {
      // Full access
      query = `
        SELECT 
          fp.*, 
          u.id as trainer_id,
          u.name as trainer_name,
          u.bio as trainer_bio
        FROM fitness_plans fp
        JOIN users u ON fp.trainer_id = u.id
        WHERE fp.id = $1
      `;
    } else {
      // Preview only
      query = `
        SELECT 
          fp.id, 
          fp.title, 
          fp.description, 
          fp.price, 
          fp.duration,
          fp.created_at,
          u.id as trainer_id,
          u.name as trainer_name
        FROM fitness_plans fp
        JOIN users u ON fp.trainer_id = u.id
        WHERE fp.id = $1
      `;
    }
    
    const result = await pool.query(query, [id]);
    
    if (result.rows.length === 0) {
      return errorResponse(res, 404, 'Plan not found');
    }
    
    const plan = result.rows[0];
    plan.hasAccess = hasAccess;
    
    return successResponse(res, 200, 'Plan fetched successfully', plan);
  } catch (error) {
    next(error);
  }
}

/**
 * Create a new fitness plan (trainer only)
 */
async function createPlan(req, res, next) {
  try {
    const { title, description, price, duration, full_details } = req.body;
    const trainerId = req.user.id;
    
    // Validation
    if (!title || !description || !price || !duration) {
      return errorResponse(res, 400, 'Please provide title, description, price, and duration');
    }
    
    const query = `
      INSERT INTO fitness_plans (trainer_id, title, description, price, duration, full_details)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;
    
    const result = await pool.query(query, [
      trainerId, title, description, price, duration, full_details || null
    ]);
    
    return successResponse(res, 201, 'Plan created successfully', result.rows[0]);
  } catch (error) {
    next(error);
  }
}

/**
 * Update a fitness plan (trainer only, own plans)
 */
async function updatePlan(req, res, next) {
  try {
    const { id } = req.params;
    const { title, description, price, duration, full_details } = req.body;
    const trainerId = req.user.id;
    
    // Check if plan exists and belongs to trainer
    const checkQuery = 'SELECT * FROM fitness_plans WHERE id = $1 AND trainer_id = $2';
    const checkResult = await pool.query(checkQuery, [id, trainerId]);
    
    if (checkResult.rows.length === 0) {
      return errorResponse(res, 404, 'Plan not found or you do not have permission to edit it');
    }
    
    // Build update query dynamically
    const updates = [];
    const values = [];
    let valueIndex = 1;
    
    if (title) {
      updates.push(`title = $${valueIndex++}`);
      values.push(title);
    }
    if (description) {
      updates.push(`description = $${valueIndex++}`);
      values.push(description);
    }
    if (price !== undefined) {
      updates.push(`price = $${valueIndex++}`);
      values.push(price);
    }
    if (duration) {
      updates.push(`duration = $${valueIndex++}`);
      values.push(duration);
    }
    if (full_details !== undefined) {
      updates.push(`full_details = $${valueIndex++}`);
      values.push(full_details);
    }
    
    updates.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id);
    values.push(trainerId);
    
    const query = `
      UPDATE fitness_plans 
      SET ${updates.join(', ')}
      WHERE id = $${valueIndex++} AND trainer_id = $${valueIndex++}
      RETURNING *
    `;
    
    const result = await pool.query(query, values);
    
    return successResponse(res, 200, 'Plan updated successfully', result.rows[0]);
  } catch (error) {
    next(error);
  }
}

/**
 * Delete a fitness plan (trainer only, own plans)
 */
async function deletePlan(req, res, next) {
  try {
    const { id } = req.params;
    const trainerId = req.user.id;
    
    const query = 'DELETE FROM fitness_plans WHERE id = $1 AND trainer_id = $2 RETURNING *';
    const result = await pool.query(query, [id, trainerId]);
    
    if (result.rows.length === 0) {
      return errorResponse(res, 404, 'Plan not found or you do not have permission to delete it');
    }
    
    return successResponse(res, 200, 'Plan deleted successfully');
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAllPlans,
  getPlanById,
  createPlan,
  updatePlan,
  deletePlan
};
