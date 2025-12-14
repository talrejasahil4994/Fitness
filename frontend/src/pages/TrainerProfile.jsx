import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import apiClient from '../api/apiClient';
import PlanCard from '../components/PlanCard';
import './TrainerProfile.css';

export default function TrainerProfile() {
    const { id } = useParams();
    const [trainer, setTrainer] = useState(null);
    const [loading, setLoading] = useState(true);
    const [followLoading, setFollowLoading] = useState(false);

    useEffect(() => {
        fetchTrainerProfile();
    }, [id]);

    const fetchTrainerProfile = async () => {
        try {
            const response = await apiClient.get(`/trainers/${id}`);
            setTrainer(response.data);
        } catch (error) {
            console.error('Failed to fetch trainer profile:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFollowToggle = async () => {
        setFollowLoading(true);
        try {
            if (trainer.isFollowing) {
                await apiClient.delete(`/follow/${id}`);
            } else {
                await apiClient.post(`/follow/${id}`);
            }
            setTrainer({ ...trainer, isFollowing: !trainer.isFollowing });
        } catch (error) {
            alert(error.message || 'Failed to update follow status');
        } finally {
            setFollowLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex-center" style={{ minHeight: '80vh' }}>
                <div className="spinner"></div>
            </div>
        );
    }

    if (!trainer) {
        return (
            <div className="container" style={{ paddingTop: '4rem', textAlign: 'center' }}>
                <h2>Trainer not found</h2>
            </div>
        );
    }

    return (
        <div className="trainer-profile-page">
            <div className="container">
                <div className="trainer-profile-card">
                    <div className="trainer-profile-header">
                        <div className="trainer-avatar-large">
                            {trainer.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="trainer-info-main">
                            <h1>{trainer.name}</h1>
                            <p className="trainer-email">{trainer.email}</p>
                            <div className="trainer-stats-bar">
                                <div className="stat">
                                    <span className="stat-value">{trainer.planCount}</span>
                                    <span className="stat-label">Plans Created</span>
                                </div>
                            </div>
                        </div>
                        <button
                            onClick={handleFollowToggle}
                            className={`btn ${trainer.isFollowing ? 'btn-secondary' : 'btn-primary'}`}
                            disabled={followLoading}
                        >
                            {followLoading ? 'Loading...' : trainer.isFollowing ? 'Unfollow' : 'Follow'}
                        </button>
                    </div>

                    {trainer.bio && (
                        <div className="trainer-bio-section">
                            <h3>About</h3>
                            <p>{trainer.bio}</p>
                        </div>
                    )}

                    <div className="trainer-plans-section">
                        <h2>Fitness Plans by {trainer.name}</h2>
                        {trainer.plans && trainer.plans.length > 0 ? (
                            <div className="grid grid-2 mt-lg">
                                {trainer.plans.map(plan => (
                                    <PlanCard key={plan.id} plan={plan} showTrainer={false} />
                                ))}
                            </div>
                        ) : (
                            <p className="text-muted">No plans created yet.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
