const pool = require('../config/db');
const { hashPassword, comparePassword } = require('../utils/hash.utl');
const { generateToken } = require('../utils/jwt.util');
const { successResponse, errorResponse } = require('../utils/response.util');

/**
 * User signup controller
 */
async function signup(req, res, next) {
  try {
    const { name, email, password, role, bio } = req.body;
    
    // Validation
    if (!name || !email || !password || !role) {
      return errorResponse(res, 400, 'Please provide name, email, password, and role');
    }
    
    if (!['user', 'trainer'].includes(role)) {
      return errorResponse(res, 400, 'Role must be either "user" or "trainer"');
    }
    
    // Hash password
    const hashedPassword = await hashPassword(password);
    
    // Insert user
    const query = `
      INSERT INTO users (name, email, password, role, bio)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id, name, email, role, bio, created_at
    `;
    
    const result = await pool.query(query, [name, email, hashedPassword, role, bio || null]);
    const user = result.rows[0];
    
    // Generate token
    const token = generateToken({
      id: user.id,
      email: user.email,
      role: user.role
    });
    
    return successResponse(res, 201, 'User registered successfully', {
      user,
      token
    });
    
  } catch (error) {
    if (error.code === '23505') { // Duplicate email
      return errorResponse(res, 400, 'Email already exists');
    }
    next(error);
  }
}

/**
 * User login controller
 */
async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    
    // Validation
    if (!email || !password) {
      return errorResponse(res, 400, 'Please provide email and password');
    }
    
    // Find user
    const query = 'SELECT * FROM users WHERE email = $1';
    const result = await pool.query(query, [email]);
    
    if (result.rows.length === 0) {
      return errorResponse(res, 401, 'Invalid email or password');
    }
    
    const user = result.rows[0];
    
    // Compare password
    const isPasswordValid = await comparePassword(password, user.password);
    
    if (!isPasswordValid) {
      return errorResponse(res, 401, 'Invalid email or password');
    }
    
    // Generate token
    const token = generateToken({
      id: user.id,
      email: user.email,
      role: user.role
    });
    
    // Remove password from response
    delete user.password;
    
    return successResponse(res, 200, 'Login successful', {
      user,
      token
    });
    
  } catch (error) {
    next(error);
  }
}

module.exports = {
  signup,
  login
};
