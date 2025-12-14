import { Link } from 'react-router-dom';
import './TrainerCard.css';

export default function TrainerCard({ trainer, onFollowToggle, isFollowing }) {
    return (
        <div className="trainer-card">
            <div className="trainer-header">
                <Link to={`/trainers/${trainer.id}`} className="trainer-info">
                    <div className="trainer-avatar">
                        {trainer.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h3 className="trainer-name">{trainer.name}</h3>
                        <p className="trainer-stats">{trainer.plan_count || 0} Plans</p>
                    </div>
                </Link>

                {onFollowToggle && (
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            onFollowToggle(trainer.id);
                        }}
                        className={`btn btn-sm ${isFollowing ? 'btn-secondary' : 'btn-primary'}`}
                    >
                        {isFollowing ? 'Unfollow' : 'Follow'}
                    </button>
                )}
            </div>

            {trainer.bio && (
                <p className="trainer-bio">{trainer.bio}</p>
            )}
        </div>
    );
}
