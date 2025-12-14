import { Link } from 'react-router-dom';
import './PlanCard.css';

export default function PlanCard({ plan, showTrainer = true }) {
    return (
        <Link to={`/plans/${plan.id}`} className="plan-card">
            <div className="plan-card-header">
                <h3 className="plan-title">{plan.title}</h3>
                <div className="plan-price">${plan.price}</div>
            </div>

            <p className="plan-description">{plan.description}</p>

            <div className="plan-meta">
                <div className="plan-meta-item">
                    <span className="meta-icon">📅</span>
                    <span>{plan.duration} days</span>
                </div>
                {showTrainer && plan.trainer_name && (
                    <div className="plan-meta-item">
                        <span className="meta-icon">👤</span>
                        <span>{plan.trainer_name}</span>
                    </div>
                )}
            </div>

            {plan.is_purchased && (
                <div className="plan-badge purchased-badge">✓ Purchased</div>
            )}

            {plan.from_followed_trainer && !plan.is_purchased && (
                <div className="plan-badge followed-badge">From Followed Trainer</div>
            )}
        </Link>
    );
}
