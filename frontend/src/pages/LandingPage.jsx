import { useState, useEffect } from 'react';
import apiClient from '../api/apiClient';
import PlanCard from '../components/PlanCard';
import TrainerCard from '../components/TrainerCard';
import './LandingPage.css';

export default function LandingPage() {
    const [plans, setPlans] = useState([]);
    const [trainers, setTrainers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState('plans');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            // Fetch plans
            try {
                const plansRes = await apiClient.get('/plans');
                if (plansRes.data) {
                    setPlans(plansRes.data);
                }
            } catch (err) {
                console.error('Failed to fetch plans:', err);
            }

            // Fetch trainers
            try {
                const trainersRes = await apiClient.get('/trainers');
                if (trainersRes.data) {
                    setTrainers(trainersRes.data);
                }
            } catch (err) {
                console.error('Failed to fetch trainers:', err);
            }
        } catch (error) {
            console.error('General fetch error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFollowToggle = async (trainerId) => {
        try {
            const trainer = trainers.find(t => t.id === trainerId);
            if (trainer.is_following) {
                await apiClient.delete(`/follow/${trainerId}`);
            } else {
                await apiClient.post(`/follow/${trainerId}`);
            }

            // Update local state
            setTrainers(trainers.map(t =>
                t.id === trainerId
                    ? { ...t, is_following: !t.is_following }
                    : t
            ));
        } catch (error) {
            alert(error.message || 'Failed to update follow status');
        }
    };

    const filteredPlans = plans.filter(plan =>
        plan.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        plan.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        plan.trainer_name?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredTrainers = trainers.filter(trainer =>
        trainer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trainer.bio?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="flex-center" style={{ minHeight: '80vh' }}>
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="landing-page">
            <div className="hero-section">
                <div className="container">
                    <h1 className="hero-title">Transform Your Fitness Journey</h1>
                    <p className="hero-subtitle">
                        Discover personalized fitness plans from certified trainers and achieve your goals
                    </p>
                    <div className="search-box">
                        <input
                            type="text"
                            placeholder={activeTab === 'plans' ? "Search plans..." : "Search trainers..."}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />
                    </div>
                </div>
            </div>

            <div className="content-section">
                <div className="container">
                    <div className="tabs-container">
                        <button
                            className={`tab-btn ${activeTab === 'plans' ? 'active' : ''}`}
                            onClick={() => setActiveTab('plans')}
                        >
                            Fitness Plans
                        </button>
                        <button
                            className={`tab-btn ${activeTab === 'trainers' ? 'active' : ''}`}
                            onClick={() => setActiveTab('trainers')}
                        >
                            Expert Trainers
                        </button>
                    </div>

                    {activeTab === 'plans' ? (
                        <div className="plans-grid-section">
                            <div className="section-header">
                                <h2>All Fitness Plans</h2>
                                <p className="text-muted">{filteredPlans.length} plans available</p>
                            </div>

                            {filteredPlans.length === 0 ? (
                                <div className="empty-state">
                                    <p>No plans found matching your search.</p>
                                </div>
                            ) : (
                                <div className="grid grid-2">
                                    {filteredPlans.map(plan => (
                                        <PlanCard key={plan.id} plan={plan} />
                                    ))}
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="trainers-grid-section">
                            <div className="section-header">
                                <h2>Connect with Trainers</h2>
                                <p className="text-muted">{filteredTrainers.length} trainers available</p>
                            </div>

                            {filteredTrainers.length === 0 ? (
                                <div className="empty-state">
                                    <p>No trainers found matching your search.</p>
                                </div>
                            ) : (
                                <div className="grid grid-3">
                                    {filteredTrainers.map(trainer => (
                                        <TrainerCard
                                            key={trainer.id}
                                            trainer={trainer}
                                            onFollowToggle={handleFollowToggle}
                                            isFollowing={trainer.is_following}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
