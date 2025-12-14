const pool = require('../config/db');
const { successResponse, errorResponse } = require('../utils/response.util');
const { processPayment } = require('../services/payment.service');

/**
 * Subscribe to a fitness plan
 */
async function subscribeToPlan(req, res, next) {
  try {
    const { planId } = req.params;
    const userId = req.user.id;
    
    // Check if plan exists
    const planQuery = 'SELECT * FROM fitness_plans WHERE id = $1';
    const planResult = await pool.query(planQuery, [planId]);
    
    if (planResult.rows.length === 0) {
      return errorResponse(res, 404, 'Plan not found');
    }
    
    const plan = planResult.rows[0];
    
    // Check if already subscribed
    const checkQuery = 'SELECT * FROM subscriptions WHERE user_id = $1 AND plan_id = $2';
    const checkResult = await pool.query(checkQuery, [userId, planId]);
    
    if (checkResult.rows.length > 0) {
      return errorResponse(res, 400, 'Already subscribed to this plan');
    }
    
    // Process payment (simulated)
    const payment = await processPayment(userId, planId, plan.price);
    
    if (!payment.success) {
      return errorResponse(res, 400, 'Payment failed');
    }
    
    // Create subscription
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + plan.duration);
    
    const insertQuery = `
      INSERT INTO subscriptions (user_id, plan_id, expires_at)
      VALUES ($1, $2, $3)
      RETURNING *
    `;
    
    const result = await pool.query(insertQuery, [userId, planId, expiresAt]);
    
    return successResponse(res, 201, 'Subscription successful', {
      subscription: result.rows[0],
      payment
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Get user's subscribed plans
 */
async function getMyPlans(req, res, next) {
  try {
    const userId = req.user.id;
    
    const query = `
      SELECT 
        s.id as subscription_id,
        s.purchased_at,
        s.expires_at,
        fp.*,
        u.name as trainer_name
      FROM subscriptions s
      JOIN fitness_plans fp ON s.plan_id = fp.id
      JOIN users u ON fp.trainer_id = u.id
      WHERE s.user_id = $1
      ORDER BY s.purchased_at DESC
    `;
    
    const result = await pool.query(query, [userId]);
    
    return successResponse(res, 200, 'Subscribed plans fetched successfully', result.rows);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  subscribeToPlan,
  getMyPlans
};
