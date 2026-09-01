import React from 'react';
import { habits as habitAPI } from '../api.js';

const HabitCard = ({ habit, onUpdate, onDelete }) => {
  const handleToggle = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const updated = await habitAPI.toggle(habit._id, today);
      onUpdate(updated);
    } catch (error) {
      alert('Error toggling habit: ' + error.message);
    }
  };

  const today = new Date().toISOString().split('T')[0];
  const isCompletedToday = habit.completedDates.includes(today);

  return (
    <div className="habit-card">
      <div className="habit-header">
        <div>
          <div className="habit-icon">{habit.icon}</div>
          <h3 className="habit-title">{habit.title}</h3>
          <span className="habit-category">{habit.category}</span>
        </div>
      </div>

      <div className="habit-stats">
        <div className="habit-stat">
          <span className="habit-stat-value">🔥 {habit.currentStreak}</span>
          <span className="habit-stat-label">Current</span>
        </div>
        <div className="habit-stat">
          <span className="habit-stat-value">⭐ {habit.bestStreak}</span>
          <span className="habit-stat-label">Best</span>
        </div>
        <div className="habit-stat">
          <span className="habit-stat-value">{habit.completedDates.length}</span>
          <span className="habit-stat-label">Days</span>
        </div>
      </div>

      <button
        className={`habit-completion-btn ${isCompletedToday ? 'completed' : ''}`}
        onClick={handleToggle}
      >
        {isCompletedToday ? '✓ Completed Today' : '○ Mark Complete'}
      </button>

      <div className="habit-actions">
        <button
          className="btn btn-danger btn-small"
          onClick={() => {
            if (window.confirm('Delete this habit?')) {
              onDelete(habit._id);
            }
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default HabitCard;
