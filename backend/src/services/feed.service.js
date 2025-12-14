const pool = require('../config/db');

/**
 * Build personalized feed for a user
 * Returns plans from followed trainers and purchased plans
 */
async function buildPersonalizedFeed(userId) {
  const query = `
    SELECT DISTINCT
      fp.id,
      fp.title,
      fp.description,
      fp.price,
      fp.duration,
      fp.created_at,
      u.id as trainer_id,
      u.name as trainer_name,
      u.bio as trainer_bio,
      CASE WHEN s.id IS NOT NULL THEN true ELSE false END as is_purchased,
      CASE WHEN f.id IS NOT NULL THEN true ELSE false END as from_followed_trainer
    FROM fitness_plans fp
    JOIN users u ON fp.trainer_id = u.id
    LEFT JOIN subscriptions s ON fp.id = s.plan_id AND s.user_id = $1
    LEFT JOIN follows f ON u.id = f.trainer_id AND f.user_id = $1
    WHERE f.id IS NOT NULL OR s.id IS NOT NULL
    ORDER BY fp.created_at DESC
  `;
  
  const result = await pool.query(query, [userId]);
  return result.rows;
}

module.exports = {
  buildPersonalizedFeed
};
