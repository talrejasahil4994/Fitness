import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
    const { user, logout, isTrainer } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="container">
                <div className="navbar-content">
                    <Link to="/" className="navbar-brand">
                        <span className="brand-icon">💪</span>
                        <span className="brand-text">FitPlanHub</span>
                    </Link>

                    <div className="navbar-links">
                        {user ? (
                            <>
                                <Link to="/" className="nav-link">Explore Plans</Link>
                                {isTrainer ? (
                                    <Link to="/dashboard" className="nav-link">My Dashboard</Link>
                                ) : (
                                    <>
                                        <Link to="/feed" className="nav-link">My Feed</Link>
                                    </>
                                )}
                                <div className="navbar-user">
                                    <span className="user-name">{user.name}</span>
                                    <span className="user-badge">{user.role}</span>
                                </div>
                                <button onClick={handleLogout} className="btn btn-ghost btn-sm">
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="btn btn-ghost btn-sm">Login</Link>
                                <Link to="/signup" className="btn btn-primary btn-sm">Sign Up</Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
