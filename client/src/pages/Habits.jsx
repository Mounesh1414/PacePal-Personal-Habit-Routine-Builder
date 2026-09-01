import React, { useState, useEffect } from 'react';
import { habits as habitAPI } from '../api.js';
import HabitCard from '../components/HabitCard.jsx';

const Habits = () => {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Personal',
    target: '1',
    unit: 'times',
    frequency: 'Daily',
    icon: '⭐',
    color: '#6d5dfc'
  });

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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'target' ? parseInt(value) || 1 : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!formData.title.trim()) {
        alert('Habit title is required');
        return;
      }

      const newHabit = await habitAPI.create({
        ...formData,
        target: parseInt(formData.target)
      });

      setHabits([...habits, newHabit]);
      setFormData({
        title: '',
        category: 'Personal',
        target: '1',
        unit: 'times',
        frequency: 'Daily',
        icon: '⭐',
        color: '#6d5dfc'
      });
      setShowForm(false);
      setError('');
    } catch (err) {
      setError(err.message);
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

  if (loading) {
    return <div className="loading">Loading your habits...</div>;
  }

  return (
    <div>
      {error && <div className="error-message">{error}</div>}

      <div className="create-section">
        {!showForm && (
          <button
            className="btn btn-primary"
            onClick={() => setShowForm(true)}
          >
            + Create New Habit
          </button>
        )}

        {showForm && (
          <div className="form-container">
            <h2 style={{ marginBottom: '1.5rem' }}>Create New Habit</h2>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Habit Name *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="e.g., Exercise, Read, Meditate"
                />
              </div>

              <div className="form-group">
                <label>Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                >
                  <option value="Health">Health</option>
                  <option value="Fitness">Fitness</option>
                  <option value="Mindfulness">Mindfulness</option>
                  <option value="Learning">Learning</option>
                  <option value="Productivity">Productivity</option>
                  <option value="Personal">Personal</option>
                </select>
              </div>

              <div className="form-group">
                <label>Target</label>
                <input
                  type="number"
                  name="target"
                  value={formData.target}
                  onChange={handleInputChange}
                  min="1"
                />
              </div>

              <div className="form-group">
                <label>Unit</label>
                <input
                  type="text"
                  name="unit"
                  value={formData.unit}
                  onChange={handleInputChange}
                  placeholder="e.g., minutes, pages, times"
                />
              </div>

              <div className="form-group">
                <label>Frequency</label>
                <select
                  name="frequency"
                  value={formData.frequency}
                  onChange={handleInputChange}
                >
                  <option value="Daily">Daily</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Monthly">Monthly</option>
                </select>
              </div>

              <div className="form-group">
                <label>Icon/Emoji</label>
                <input
                  type="text"
                  name="icon"
                  value={formData.icon}
                  onChange={handleInputChange}
                  placeholder="🏃"
                  maxLength="3"
                />
              </div>

              <div className="form-group">
                <label>Color</label>
                <input
                  type="color"
                  name="color"
                  value={formData.color}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-buttons">
                <button type="submit" className="btn btn-primary">
                  Create Habit
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      <h2 style={{ color: 'white', marginBottom: '1rem' }}>All Habits</h2>

      {habits.length === 0 ? (
        <div style={{
          background: 'white',
          padding: '2rem',
          borderRadius: '1rem',
          textAlign: 'center',
          color: '#666'
        }}>
          <p>No habits created yet. Click "Create New Habit" to get started!</p>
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

export default Habits;
