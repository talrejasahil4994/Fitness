import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import apiClient from '../api/apiClient';
import PlanCard from '../components/PlanCard';
import './TrainerDashboard.css';

export default function TrainerDashboard() {
    const { user } = useAuth();
    const [plans, setPlans] = useState([]);
    const [myFeed, setMyFeed] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingPlan, setEditingPlan] = useState(null);
    const [activeTab, setActiveTab] = useState('myPlans');
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        duration: '',
        full_details: ''
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [plansResponse, feedResponse] = await Promise.all([
                apiClient.get('/plans'),
                apiClient.get('/subscriptions/my-plans')
            ]);

            // Filter only trainer's own plans
            const myPlans = plansResponse.data.filter(p => p.trainer_id === user.id);
            setPlans(myPlans);
            setMyFeed(feedResponse.data);
        } catch (error) {
            console.error('Failed to fetch data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingPlan) {
                await apiClient.put(`/plans/${editingPlan.id}`, formData);
                alert('Plan updated successfully!');
            } else {
                await apiClient.post('/plans', formData);
                alert('Plan created successfully!');
            }

            resetForm();
            fetchData();
        } catch (error) {
            alert(error.message || 'Failed to save plan');
        }
    };

    const handleEdit = (plan) => {
        setEditingPlan(plan);
        setFormData({
            title: plan.title,
            description: plan.description,
            price: plan.price,
            duration: plan.duration,
            full_details: plan.full_details || ''
        });
        setShowForm(true);
    };

    const handleDelete = async (planId) => {
        if (!confirm('Are you sure you want to delete this plan?')) return;

        try {
            await apiClient.delete(`/plans/${planId}`);
            alert('Plan deleted successfully!');
            fetchData();
        } catch (error) {
            alert(error.message || 'Failed to delete plan');
        }
    };

    const resetForm = () => {
        setFormData({
            title: '',
            description: '',
            price: '',
            duration: '',
            full_details: ''
        });
        setEditingPlan(null);
        setShowForm(false);
    };

    if (loading) {
        return (
            <div className="flex-center" style={{ minHeight: '80vh' }}>
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="trainer-dashboard">
            <div className="container">
                <div className="dashboard-header">
                    <div>
                        <h1>Trainer Dashboard</h1>
                        <p className="text-muted">Manage your fitness plans and view your subscriptions</p>
                    </div>
                </div>

                <div className="tabs">
                    <button
                        className={`tab ${activeTab === 'myPlans' ? 'active' : ''}`}
                        onClick={() => setActiveTab('myPlans')}
                    >
                        My Plans ({plans.length})
                    </button>
                    <button
                        className={`tab ${activeTab === 'myFeed' ? 'active' : ''}`}
                        onClick={() => setActiveTab('myFeed')}
                    >
                        My Feed ({myFeed.length})
                    </button>
                </div>

                <div className="tab-content">
                    {activeTab === 'myPlans' ? (
                        <div className="my-plans-section">
                            <div className="section-header">
                                <button
                                    onClick={() => setShowForm(!showForm)}
                                    className="btn btn-primary"
                                >
                                    {showForm ? 'Cancel' : '+ Create New Plan'}
                                </button>
                            </div>

                            {showForm && (
                                <div className="plan-form-card">
                                    <h2>{editingPlan ? 'Edit Plan' : 'Create New Plan'}</h2>
                                    <form onSubmit={handleSubmit}>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label className="form-label">Plan Title *</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    value={formData.title}
                                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                                    required
                                                />
                                            </div>

                                            <div className="form-group">
                                                <label className="form-label">Price ($) *</label>
                                                <input
                                                    type="number"
                                                    step="0.01"
                                                    className="form-control"
                                                    value={formData.price}
                                                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                                    required
                                                />
                                            </div>

                                            <div className="form-group">
                                                <label className="form-label">Duration (days) *</label>
                                                <input
                                                    type="number"
                                                    className="form-control"
                                                    value={formData.duration}
                                                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="form-group">
                                            <label className="form-label">Description *</label>
                                            <textarea
                                                className="form-control"
                                                rows="3"
                                                value={formData.description}
                                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                                required
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label className="form-label">Full Plan Details</label>
                                            <textarea
                                                className="form-control"
                                                rows="6"
                                                placeholder="Detailed workout routines, nutrition guides, etc..."
                                                value={formData.full_details}
                                                onChange={(e) => setFormData({ ...formData, full_details: e.target.value })}
                                            />
                                        </div>

                                        <div className="form-actions">
                                            <button type="submit" className="btn btn-primary">
                                                {editingPlan ? 'Update Plan' : 'Create Plan'}
                                            </button>
                                            <button type="button" onClick={resetForm} className="btn btn-ghost">
                                                Cancel
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            )}

                            <div className="plans-list">
                                <h2>My Created Plans ({plans.length})</h2>

                                {plans.length === 0 ? (
                                    <div className="empty-state">
                                        <p>You haven't created any plans yet. Click "Create New Plan" to get started!</p>
                                    </div>
                                ) : (
                                    <div className="plans-grid">
                                        {plans.map(plan => (
                                            <div key={plan.id} className="plan-item">
                                                <div className="plan-item-header">
                                                    <h3>{plan.title}</h3>
                                                    <div className="plan-item-price">${plan.price}</div>
                                                </div>
                                                <p className="plan-item-description">{plan.description}</p>
                                                <div className="plan-item-meta">
                                                    <span>📅 {plan.duration} days</span>
                                                </div>
                                                <div className="plan-item-actions">
                                                    <button
                                                        onClick={() => handleEdit(plan)}
                                                        className="btn btn-sm btn-secondary"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(plan.id)}
                                                        className="btn btn-sm btn-ghost"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="my-feed-section">
                            <h2>My Purchased Courses</h2>
                            {myFeed.length === 0 ? (
                                <div className="empty-state">
                                    <h3>No purchased courses yet</h3>
                                    <p>Subscribe to other trainers' plans to expand your knowledge!</p>
                                </div>
                            ) : (
                                <div className="grid grid-2">
                                    {myFeed.map(plan => (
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
