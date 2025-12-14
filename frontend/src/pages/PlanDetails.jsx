import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import apiClient from '../api/apiClient';
import { useAuth } from '../context/AuthContext';
import './PlanDetails.css';

export default function PlanDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [plan, setPlan] = useState(null);
    const [loading, setLoading] = useState(true);
    const [subscribing, setSubscribing] = useState(false);

    useEffect(() => {
        fetchPlanDetails();
    }, [id]);

    const fetchPlanDetails = async () => {
        try {
            const response = await apiClient.get(`/plans/${id}`);
            setPlan(response.data);
        } catch (error) {
            console.error('Failed to fetch plan details:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubscribe = async () => {
        setSubscribing(true);
        try {
            await apiClient.post(`/subscriptions/${id}`);
            alert('Successfully subscribed to plan!');
            fetchPlanDetails(); // Refresh to show full details
        } catch (error) {
            alert(error.message || 'Failed to subscribe');
        } finally {
            setSubscribing(false);
        }
    };

    if (loading) {
        return (
            <div className="flex-center" style={{ minHeight: '80vh' }}>
                <div className="spinner"></div>
            </div>
        );
    }

    if (!plan) {
        return (
            <div className="container" style={{ paddingTop: '4rem', textAlign: 'center' }}>
                <h2>Plan not found</h2>
                <button onClick={() => navigate('/')} className="btn btn-primary mt-md">
                    Back to Plans
                </button>
            </div>
        );
    }

    const isOwner = user?.id === plan.trainer_id;
    const hasAccess = plan.hasAccess || isOwner;

    return (
        <div className="plan-details-page">
            <div className="container">
                <button onClick={() => navigate(-1)} className="btn btn-ghost mb-md">
                    ← Back
                </button>

                <div className="plan-details-card">
                    <div className="plan-details-header">
                        <div>
                            <h1>{plan.title}</h1>
                            <p className="trainer-info">
                                By <strong>{plan.trainer_name}</strong>
                            </p>
                        </div>
                        <div className="plan-price-tag">${plan.price}</div>
                    </div>

                    <div className="plan-meta-bar">
                        <div className="meta-item">
                            <span className="meta-icon">📅</span>
                            <span>{plan.duration} days</span>
                        </div>
                        {hasAccess && (
                            <div className="badge badge-primary">Full Access ✓</div>
                        )}
                    </div>

                    <div className="plan-content">
                        <div className="content-section">
                            <h3>Description</h3>
                            <p>{plan.description}</p>
                        </div>

                        {hasAccess ? (
                            <div className="content-section">
                                <h3>Full Plan Details</h3>
                                <div className="full-details">
                                    {plan.full_details ? (
                                        <pre>{plan.full_details}</pre>
                                    ) : (
                                        <p className="text-muted">No additional details provided.</p>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div className="content-section locked-content">
                                <h3>🔒 Full Plan Details (Locked)</h3>
                                <p className="text-muted">
                                    Subscribe to this plan to access the complete workout routines, nutrition guides, and detailed instructions.
                                </p>
                                <button
                                    onClick={handleSubscribe}
                                    className="btn btn-primary btn-lg mt-md"
                                    disabled={subscribing}
                                >
                                    {subscribing ? 'Processing...' : `Subscribe for $${plan.price}`}
                                </button>
                            </div>
                        )}

                        {plan.trainer_bio && (
                            <div className="content-section">
                                <h3>About the Trainer</h3>
                                <p>{plan.trainer_bio}</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
