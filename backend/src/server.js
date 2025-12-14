const app = require('./app');
const pool = require('./config/db');
const env = require('./config/env');

const PORT = env.PORT;

// Test database connection
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ Database connection failed:', err.message);
    process.exit(1);
  }
  console.log('⏰ Database time:', res.rows[0].now);
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 Environment: ${env.NODE_ENV}`);
  console.log(`🔗 API Base URL: http://localhost:${PORT}`);
});
