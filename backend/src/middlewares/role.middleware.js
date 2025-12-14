const { errorResponse } = require('../utils/response.util');

/**
 * Middleware to check if user has required role
 * @param {string} requiredRole - Role required to access route
 */
function requireRole(requiredRole) {
  return (req, res, next) => {
    if (!req.user) {
      return errorResponse(res, 401, 'User not authenticated');
    }
    
    if (req.user.role !== requiredRole) {
      return errorResponse(res, 403, `Access denied. ${requiredRole} role required.`);
    }
    
    next();
  };
}

module.exports = requireRole;
