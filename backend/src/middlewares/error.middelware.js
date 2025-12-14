const { errorResponse } = require('../utils/response.util');

/**
 * Global error handling middleware
 */
function errorHandler(err, req, res, next) {
  console.error('Error:', err);
  
  // Database errors
  if (err.code === '23505') {
    return errorResponse(res, 400, 'Duplicate entry. Resource already exists.');
  }
  
  if (err.code === '23503') {
    return errorResponse(res, 400, 'Referenced resource does not exist.');
  }
  
  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return errorResponse(res, 401, 'Invalid token');
  }
  
  if (err.name === 'TokenExpiredError') {
    return errorResponse(res, 401, 'Token expired');
  }
  
  // Default error
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';
  
  return errorResponse(res, statusCode, message);
}

module.exports = errorHandler;
