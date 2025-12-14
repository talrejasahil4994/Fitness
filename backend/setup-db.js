const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

// Connect to postgres database to create fitplanhub
const adminPool = new Pool({
  host: 'localhost',
  port: 5433,
  user: 'postgres',
  password: 'sahilboy9565',
  database: 'fitplanhub'
});

async function setupDatabase() {
  console.log('🔧 Setting up FitPlanHub database...\n');

  try {
    // Step 1: Create database
    console.log('1️⃣  Creating database "fitplanhub"...');
    try {
      await adminPool.query('CREATE DATABASE fitplanhub;');
      console.log('✅ Database created successfully\n');
    } catch (err) {
      if (err.code === '42P04') {
        console.log('ℹ️  Database already exists\n');
      } else {
        throw err;
      }
    }
    
    await adminPool.end();

    // Step 2: Connect to fitplanhub database
    const fitplanhubPool = new Pool({
      host: 'localhost',
      port: 5433,
      user: 'postgres',
      password: 'sahilboy9565',
      database: 'fitplanhub'
    });

    // Step 3: Run migration
    console.log('2️⃣  Running migrations...');
    const migrationSQL = fs.readFileSync(
      path.join(__dirname, 'src/db/migration.sql'),
      'utf8'
    );
    await fitplanhubPool.query(migrationSQL);
    console.log('✅ Migrations completed\n');

    // Step 4: Run seed
    console.log('3️⃣  Seeding database with sample data...');
    const seedSQL = fs.readFileSync(
      path.join(__dirname, 'src/db/seed.sql'),
      'utf8'
    );
    await fitplanhubPool.query(seedSQL);
    console.log('✅ Sample data added\n');

    await fitplanhubPool.end();

    console.log('🎉 Database setup complete!\n');
    console.log('Sample accounts available:');
    console.log('Trainers:');
    console.log('  - john@trainer.com / password123');
    console.log('  - sarah@trainer.com / password123');
    console.log('Users:');
    console.log('  - alice@user.com / password123');
    console.log('  - bob@user.com / password123\n');
    console.log('You can now start the backend server with: npm start\n');

  } catch (error) {
    console.error('❌ Error setting up database:', error.message);
    console.error('\nPlease ensure:');
    console.error('1. PostgreSQL is installed and running');
    console.error('2. Default credentials are: user=postgres, password=postgres');
    console.error('3. PostgreSQL is running on localhost:5432');
    console.error('\nIf your credentials are different, update them in backend/.env\n');
    process.exit(1);
  }
}

setupDatabase();
