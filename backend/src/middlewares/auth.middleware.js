const { verifyToken } = require('../utils/jwt.util');
const { errorResponse } = require('../utils/response.util');

/**
 * Middleware to authenticate requests using JWT token
 */
function authenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return errorResponse(res, 401, 'No token provided');
    }
    
    const token = authHeader.substring(7); // Remove 'Bearer ' prefix
    
    const decoded = verifyToken(token);
    req.user = decoded; // Attach user info to request
    
    next();
  } catch (error) {
    return errorResponse(res, 401, 'Invalid or expired token');
  }
}

module.exports = authenticate;
