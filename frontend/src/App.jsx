import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import TrainerDashboard from './pages/TrainerDashboard';
import PlanDetails from './pages/PlanDetails';
import UserFeed from './pages/UserFeed';
import TrainerProfile from './pages/TrainerProfile';

function App() {
    return (
        <AuthProvider>
            <div className="app">
                <Navbar />
                <Routes>
                    {/* Public routes */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />

                    {/* Protected routes */}
                    <Route
                        path="/"
                        element={
                            <ProtectedRoute>
                                <LandingPage />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/plans/:id"
                        element={
                            <ProtectedRoute>
                                <PlanDetails />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/trainers/:id"
                        element={
                            <ProtectedRoute>
                                <TrainerProfile />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/feed"
                        element={
                            <ProtectedRoute requireRole="user">
                                <UserFeed />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute requireRole="trainer">
                                <TrainerDashboard />
                            </ProtectedRoute>
                        }
                    />

                    {/* Catch all - redirect to landing */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </div>
        </AuthProvider>
    );
}

export default App;
