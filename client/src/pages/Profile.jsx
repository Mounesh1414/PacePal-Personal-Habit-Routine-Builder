import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';

const Profile = () => {
  const { user } = useAuth();

  if (!user) {
    return <div className="loading">Loading profile...</div>;
  }

  const memberSince = new Date(user.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="profile-container">
      <h2 style={{ marginBottom: '2rem', color: '#667eea' }}>My Profile</h2>

      <div className="profile-info">
        <h3>Name</h3>
        <p>{user.name}</p>
      </div>

      <div className="profile-info">
        <h3>Email</h3>
        <p>{user.email}</p>
      </div>

      <div className="profile-info">
        <h3>Member Since</h3>
        <p>{memberSince}</p>
      </div>

      <div className="tips-section">
        <h3>🎯 Habit Building Tips</h3>
        <ul className="tips-list">
          <li><strong>Start Small:</strong> Begin with habits that take only 5-10 minutes daily</li>
          <li><strong>Attach to Routines:</strong> Anchor new habits to existing routines (e.g., after coffee)</li>
          <li><strong>Track Consistency:</strong> Mark completion daily to build your streak</li>
          <li><strong>Avoid Perfectionism:</strong> Missing one day doesn't break your progress</li>
          <li><strong>Stack Habits:</strong> Combine related habits into routines for better results</li>
          <li><strong>Celebrate Wins:</strong> Acknowledge streaks and milestones you achieve</li>
          <li><strong>Review Weekly:</strong> Check your 7-day activity to spot patterns</li>
          <li><strong>Be Specific:</strong> Instead of "Exercise", say "30-minute morning run"</li>
        </ul>
      </div>

      <div style={{
        marginTop: '2rem',
        padding: '1.5rem',
        background: '#f0f0ff',
        borderRadius: '1rem',
        borderLeft: '4px solid #667eea'
      }}>
        <h4 style={{ color: '#667eea', marginBottom: '0.5rem' }}>💡 Did You Know?</h4>
        <p style={{ color: '#666', lineHeight: '1.6' }}>
          It takes approximately 66 days to form a new habit. The key is consistency and patience. 
          Focus on building a streak, and the habit will eventually become automatic!
        </p>
      </div>
    </div>
  );
};

export default Profile;
