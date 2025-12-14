const { successResponse } = require('../utils/response.util');
const { buildPersonalizedFeed } = require('../services/feed.service');

/**
 * Get personalized feed for user
 */
async function getFeed(req, res, next) {
  try {
    const userId = req.user.id;
    
    const feed = await buildPersonalizedFeed(userId);
    
    return successResponse(res, 200, 'Feed fetched successfully', feed);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getFeed
};
