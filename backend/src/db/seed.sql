-- FitPlanHub Seed Data
-- Note: Passwords are 'password123' hashed with bcrypt (will be generated properly in app)

-- Sample Trainers
INSERT INTO users (name, email, password, role, bio) VALUES
('John Fitness', 'john@trainer.com', '$2b$10$d7.urQ9TfTmxKFop42idoOI5UqKt0Qnpk9UwpoR3cYUXztccz2K3a', 'trainer', 'Certified personal trainer with 10 years of experience in strength training and nutrition.'),
('Sarah Strong', 'sarah@trainer.com', '$2b$10$d7.urQ9TfTmxKFop42idoOI5UqKt0Qnpk9UwpoR3cYUXztccz2K3a', 'trainer', 'Yoga instructor and wellness coach specializing in flexibility and mindfulness.'),
('Mike Muscle', 'mike@trainer.com', '$2b$10$d7.urQ9TfTmxKFop42idoOI5UqKt0Qnpk9UwpoR3cYUXztccz2K3a', 'trainer', 'Bodybuilding champion and nutrition expert focused on muscle gain programs.');

-- Sample Regular Users
INSERT INTO users (name, email, password, role, bio) VALUES
('Alice User', 'alice@user.com', '$2b$10$d7.urQ9TfTmxKFop42idoOI5UqKt0Qnpk9UwpoR3cYUXztccz2K3a', 'user', 'Fitness enthusiast looking to transform my lifestyle.'),
('Bob Client', 'bob@user.com', '$2b$10$d7.urQ9TfTmxKFop42idoOI5UqKt0Qnpk9UwpoR3cYUXztccz2K3a', 'user', 'New to fitness, excited to start my journey!');

-- Sample Fitness Plans
INSERT INTO fitness_plans (trainer_id, title, description, price, duration, full_details) VALUES
(1, 'Fat Loss Beginner Plan', 'Perfect for beginners looking to lose weight and build healthy habits.', 49.99, 30, 
'Week 1-2: Focus on cardio basics - 20 min walking daily, basic stretches
Week 3-4: Increase intensity - 30 min jogging/walking intervals, core exercises
Nutrition Guide: Calorie deficit meal plans with macros breakdown
Exercise Library: Detailed video demonstrations for all movements'),

(1, 'Strength Building Advanced', 'Advanced strength training program for experienced lifters.', 79.99, 60,
'Phase 1: Hypertrophy Focus - 4 day split, high volume training
Phase 2: Strength Focus - Progressive overload, compound movements
Phase 3: Peaking - Maximum strength development
Complete workout logs and tracking sheets included'),

(2, 'Yoga & Flexibility Flow', 'Comprehensive yoga program for all levels with daily routines.', 39.99, 45,
'Daily Sequences: Morning energizing flows, evening relaxation practices
Flexibility Progressions: Hip openers, back bends, forward folds
Meditation & Breathwork: 10-minute guided sessions
Bonus: 30-day flexibility challenge with tracking'),

(2, 'Mindful Movement', 'Combine yoga, pilates, and meditation for holistic wellness.', 59.99, 60,
'Integrated Practice: Yoga + Pilates fusion workouts
Mind-Body Connection: Meditation and breathwork techniques
Nutrition & Wellness: Holistic lifestyle guidance
Community Support: Private group access'),

(3, 'Mass Gaining Protocol', 'Complete muscle building program with nutrition and training split.', 99.99, 90,
'Training Split: 5-day intense muscle building routine
Nutrition Plan: Bulking meal plans with 3500+ calories
Supplement Guide: Evidence-based supplement recommendations
Progress Tracking: Weekly check-in protocols and adjustments');

-- Sample Subscriptions
INSERT INTO subscriptions (user_id, plan_id, purchased_at, expires_at) VALUES
(4, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP + INTERVAL '30 days'),
(5, 3, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP + INTERVAL '45 days');

-- Sample Follows
INSERT INTO follows (user_id, trainer_id, followed_at) VALUES
(4, 1, CURRENT_TIMESTAMP),
(4, 2, CURRENT_TIMESTAMP),
(5, 2, CURRENT_TIMESTAMP),
(5, 3, CURRENT_TIMESTAMP);
