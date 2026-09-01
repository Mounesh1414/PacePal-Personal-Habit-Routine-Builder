import React, { useState, useEffect } from 'react';
import { habits as habitAPI } from '../api.js';
import StatCard from '../components/StatCard.jsx';
import HabitCard from '../components/HabitCard.jsx';

const Dashboard = () => {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchHabits();
  }, []);

  const fetchHabits = async () => {
    try {
      setLoading(true);
      const data = await habitAPI.getAll();
      setHabits(data);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleHabitUpdate = (updated) => {
    setHabits(habits.map(h => h._id === updated._id ? updated : h));
  };

  const handleHabitDelete = async (id) => {
    try {
      await habitAPI.delete(id);
      setHabits(habits.filter(h => h._id !== id));
    } catch (err) {
      alert('Error deleting habit: ' + err.message);
    }
  };

  const getTodaysCompletion = () => {
    const today = new Date().toISOString().split('T')[0];
    const completed = habits.filter(h => h.completedDates.includes(today)).length;
    return { completed, total: habits.length };
  };

  const getBestStreak = () => {
    if (habits.length === 0) return 0;
    return Math.max(...habits.map(h => h.bestStreak || 0));
  };

  const getSevenDayActivity = () => {
    const activity = [];
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    for (let i = 6; i >= 0; i--) {
      const date = new Date(Date.now() - i * 86400000).toISOString().split('T')[0];
      const count = habits.filter(h => h.completedDates.includes(date)).length;
      activity.push({
        day: days[new Date(date).getDay()],
        count,
        date
      });
    }

    return activity;
  };

  const completion = getTodaysCompletion();
  const completionPercentage = completion.total === 0 ? 0 : Math.round((completion.completed / completion.total) * 100);
  const sevenDayActivity = getSevenDayActivity();

  if (loading) {
    return <div className="loading">Loading your habits...</div>;
  }

  return (
    <div>
      {error && <div className="error-message">{error}</div>}

      <div className="dashboard">
        <StatCard
          title="Today's Progress"
          value={`${completion.completed}/${completion.total}`}
          unit={`${completionPercentage}% complete`}
          icon="📊"
        />
        <StatCard
          title="Best Streak"
          value={getBestStreak()}
          unit="days"
          icon="🔥"
        />
        <StatCard
          title="Active Habits"
          value={habits.length}
          unit="total habits"
          icon="⭐"
        />
      </div>

      <div className="activity-chart">
        <h3>7-Day Activity</h3>
        {sevenDayActivity.map((activity) => (
          <div key={activity.date} className="day-activity">
            <div className="day-name">{activity.day}</div>
            <div className="activity-bar">
              <div
                className="activity-fill"
                style={{
                  width: habits.length === 0 ? '0%' : `${(activity.count / habits.length) * 100}%`
                }}
              ></div>
              <div className="activity-percentage">
                {activity.count}/{habits.length}
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2 style={{ color: 'white', marginTop: '2rem', marginBottom: '1rem' }}>
        Your Habits
      </h2>

      {habits.length === 0 ? (
        <div style={{ 
          background: 'white', 
          padding: '2rem', 
          borderRadius: '1rem',
          textAlign: 'center',
          color: '#666'
        }}>
          <p>No habits yet. Go to Habits page to create your first habit!</p>
        </div>
      ) : (
        <div className="habits-container">
          {habits.map(habit => (
            <HabitCard
              key={habit._id}
              habit={habit}
              onUpdate={handleHabitUpdate}
              onDelete={handleHabitDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
