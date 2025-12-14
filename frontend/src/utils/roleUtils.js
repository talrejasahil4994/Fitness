/**
 * Check if user is a trainer
 */
export function isTrainer(user) {
  return user && user.role === 'trainer';
}

/**
 * Check if user is a regular user
 */
export function isRegularUser(user) {
  return user && user.role === 'user';
}

/**
 * Get user display role
 */
export function getUserRole(user) {
  if (!user) return 'Guest';
  return user.role === 'trainer' ? 'Trainer' : 'User';
}
