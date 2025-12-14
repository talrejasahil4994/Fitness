import { useState, useEffect } from 'react';
import apiClient from '../api/apiClient';
import PlanCard from '../components/PlanCard';
import './UserFeed.css';

export default function UserFeed() {
    const [feed, setFeed] = useState([]);
    const [myPlans, setMyPlans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('feed');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [feedResponse, plansResponse] = await Promise.all([
                apiClient.get('/feed'),
                apiClient.get('/subscriptions/my-plans')
            ]);
            setFeed(feedResponse.data);
            setMyPlans(plansResponse.data);
        } catch (error) {
            console.error('Failed to fetch data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex-center" style={{ minHeight: '80vh' }}>
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="user-feed-page">
            <div className="container">
                <div className="feed-header">
                    <h1>My Fitness Hub</h1>
                    <p className="text-muted">Your personalized fitness content and subscriptions</p>
                </div>

                <div className="tabs">
                    <button
                        className={`tab ${activeTab === 'feed' ? 'active' : ''}`}
                        onClick={() => setActiveTab('feed')}
                    >
                        Personalized Feed ({feed.length})
                    </button>
                    <button
                        className={`tab ${activeTab === 'plans' ? 'active' : ''}`}
                        onClick={() => setActiveTab('plans')}
                    >
                        My Subscriptions ({myPlans.length})
                    </button>
                </div>

                <div className="tab-content">
                    {activeTab === 'feed' ? (
                        <div className="feed-section">
                            {feed.length === 0 ? (
                                <div className="empty-state">
                                    <h3>Your feed is empty</h3>
                                    <p>Follow trainers to see their latest plans here!</p>
                                </div>
                            ) : (
                                <div className="grid grid-2">
                                    {feed.map(plan => (
                                        <PlanCard key={plan.id} plan={plan} />
                                    ))}
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="plans-section">
                            {myPlans.length === 0 ? (
                                <div className="empty-state">
                                    <h3>No subscriptions yet</h3>
                                    <p>Subscribe to fitness plans to start your journey!</p>
                                </div>
                            ) : (
                                <div className="grid grid-2">
                                    {myPlans.map(plan => (
                                        <PlanCard key={plan.id} plan={plan} showTrainer={true} />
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
