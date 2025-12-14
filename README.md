# FitPlanHub - Trainers & Users Platform

A full-stack web application where certified trainers create fitness plans and users can purchase and follow these plans.

## Features

### For Trainers
- 🎯 Create, edit, and delete fitness plans
- 💰 Set pricing and duration for each plan
- 📝 Provide detailed plan content for subscribers
- 👥 View your created plans in a dashboard

### For Users
- 🔍 Browse all available fitness plans
- 💳 Subscribe to plans (simulated payment)
- 👤 Follow favorite trainers
- 📊 Personalized feed showing plans from followed trainers
- 🎁 Access full plan details after subscription

## Tech Stack

**Backend:**
- Node.js & Express
- PostgreSQL database
- JWT authentication
- Bcrypt password hashing

**Frontend:**
- React 18
- Vite
- React Router v6
- Axios
- Modern CSS with glassmorphism & animations

## Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Installation

### 1. Clone the repository

```bash
cd c:\Users\talre_vdf0cce\OneDrive\Desktop\Fitness
```

### 2. Database Setup

Create a PostgreSQL database:

```sql
CREATE DATABASE fitplanhub;
```

Run the migration to create tables:

```bash
psql -U postgres -d fitplanhub -f backend/src/db/migration.sql
```

Optionally, seed with sample data:

```bash
psql -U postgres -d fitplanhub -f backend/src/db/seed.sql
```

### 3. Backend Setup

```bash
cd backend
npm install
```

Update `.env` file with your database credentials (already created):

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=fitplanhub
JWT_SECRET=fitplanhub-secret-key-development-only
```

Start the backend server:

```bash
npm start
```

Backend will run on `http://localhost:5000`

### 4. Frontend Setup

```bash
cd frontend
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## Usage

### Creating Accounts

1. Navigate to `http://localhost:5173`
2. Click "Sign Up"
3. Choose role: **Trainer** or **User**
4. Fill in the form and submit

### Trainer Workflow

1. Login as a trainer
2. Navigate to "My Dashboard"
3. Click "Create New Plan"
4. Fill in plan details (title, description, price, duration, full details)
5. Submit to create the plan
6. Edit or delete plans from the dashboard

### User Workflow

1. Login as a user
2. Browse plans on the landing page
3. Click on a plan to view details
4. Subscribe to access full plan content
5. Follow trainers from their profile pages
6. View personalized feed with plans from followed trainers

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user/trainer
- `POST /api/auth/login` - Login and receive JWT token

### Plans
- `GET /api/plans` - Get all plans
- `GET /api/plans/:id` - Get plan details (access-controlled)
- `POST /api/plans` - Create plan (trainer only)
- `PUT /api/plans/:id` - Update plan (trainer only)
- `DELETE /api/plans/:id` - Delete plan (trainer only)

### Subscriptions
- `POST /api/subscriptions/:planId` - Subscribe to plan
- `GET /api/subscriptions/my-plans` - Get user's subscribed plans

### Follow
- `POST /api/follow/:trainerId` - Follow trainer
- `DELETE /api/follow/:trainerId` - Unfollow trainer
- `GET /api/follow/following` - Get followed trainers
- `GET /api/follow/status/:trainerId` - Check follow status

### Feed
- `GET /api/feed` - Get personalized feed

### Trainers
- `GET /api/trainers/:id` - Get trainer profile with plans

## Project Structure

```
Fitness/
├── backend/
│   ├── src/
│   │   ├── config/         # Environment and database config
│   │   ├── controllers/    # Route controllers
│   │   ├── db/            # Database migrations and seeds
│   │   ├── middlewares/   # Auth and error handling
│   │   ├── routes/        # API routes
│   │   ├── services/      # Business logic
│   │   ├── utils/         # Helper functions
│   │   ├── app.js         # Express app setup
│   │   └── server.js      # Server entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── api/           # API client
    │   ├── components/    # Reusable components
    │   ├── context/       # React context (Auth)
    │   ├── pages/         # Page components
    │   ├── utils/         # Helper functions
    │   ├── App.jsx        # Main app with routing
    │   ├── main.jsx       # React entry point
    │   └── index.css      # Global styles
    └── package.json
```

## Sample Credentials (if using seed data)

**Trainers:**
- Email: `john@trainer.com` | Password: `password123`
- Email: `sarah@trainer.com` | Password: `password123`
- Email: `mike@trainer.com` | Password: `password123`

**Users:**
- Email: `alice@user.com` | Password: `password123`
- Email: `bob@user.com` | Password: `password123`

## Development

**Backend:**
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

**Frontend:**
```bash
cd frontend
npm run dev  # Vite dev server with HMR
```

## Building for Production

**Frontend:**
```bash
cd frontend
npm run build
```

## Notes

- Payment is simulated - no real payment gateway is integrated
- JWT tokens expire after 7 days (configurable in .env)
- All passwords are hashed using bcrypt
- CORS is enabled for development
- The UI features modern design with gradients, glassmorphism, and smooth animations

## License

This project is for educational purposes.
