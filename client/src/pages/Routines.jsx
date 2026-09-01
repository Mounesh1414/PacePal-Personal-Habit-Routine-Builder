import React, { useState, useEffect } from 'react';
import { routines as routineAPI } from '../api.js';

const Routines = () => {
  const [routines, setRoutines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    steps: ['']
  });

  useEffect(() => {
    fetchRoutines();
  }, []);

  const fetchRoutines = async () => {
    try {
      setLoading(true);
      const data = await routineAPI.getAll();
      setRoutines(data);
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
      [name]: value
    }));
  };

  const handleStepChange = (index, value) => {
    const newSteps = [...formData.steps];
    newSteps[index] = value;
    setFormData(prev => ({
      ...prev,
      steps: newSteps
    }));
  };

  const handleAddStep = () => {
    setFormData(prev => ({
      ...prev,
      steps: [...prev.steps, '']
    }));
  };

  const handleRemoveStep = (index) => {
    setFormData(prev => ({
      ...prev,
      steps: prev.steps.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!formData.name.trim()) {
        alert('Routine name is required');
        return;
      }

      const filteredSteps = formData.steps.filter(step => step.trim());

      const newRoutine = await routineAPI.create({
        name: formData.name,
        description: formData.description,
        steps: filteredSteps
      });

      setRoutines([...routines, newRoutine]);
      setFormData({
        name: '',
        description: '',
        steps: ['']
      });
      setShowForm(false);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this routine?')) {
      try {
        await routineAPI.delete(id);
        setRoutines(routines.filter(r => r._id !== id));
      } catch (err) {
        alert('Error deleting routine: ' + err.message);
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading your routines...</div>;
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
            + Create New Routine
          </button>
        )}

        {showForm && (
          <div className="form-container">
            <h2 style={{ marginBottom: '1.5rem' }}>Create New Routine</h2>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Routine Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g., Morning Routine, Evening Routine"
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe your routine"
                />
              </div>

              <div className="form-group">
                <label>Steps</label>
                {formData.steps.map((step, index) => (
                  <div key={index} style={{ marginBottom: '0.75rem', display: 'flex', gap: '0.5rem' }}>
                    <input
                      type="text"
                      value={step}
                      onChange={(e) => handleStepChange(index, e.target.value)}
                      placeholder={`Step ${index + 1}`}
                      style={{ flex: 1 }}
                    />
                    {formData.steps.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveStep(index)}
                        className="btn btn-danger btn-small"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={handleAddStep}
                  className="btn btn-secondary"
                  style={{ marginTop: '0.5rem' }}
                >
                  + Add Step
                </button>
              </div>

              <div className="form-buttons">
                <button type="submit" className="btn btn-primary">
                  Create Routine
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

      <h2 style={{ color: 'white', marginBottom: '1rem' }}>Your Routines</h2>

      {routines.length === 0 ? (
        <div style={{
          background: 'white',
          padding: '2rem',
          borderRadius: '1rem',
          textAlign: 'center',
          color: '#666'
        }}>
          <p>No routines created yet. Click "Create New Routine" to build your first routine!</p>
        </div>
      ) : (
        <div className="routines-container">
          {routines.map(routine => (
            <div key={routine._id} className="routine-card">
              <h3 className="routine-name">{routine.name}</h3>
              {routine.description && (
                <p className="routine-description">{routine.description}</p>
              )}

              {routine.steps.length > 0 && (
                <>
                  <h4 style={{ marginBottom: '0.75rem', color: '#333' }}>Steps:</h4>
                  <ul className="routine-steps">
                    {routine.steps.map((step, index) => (
                      <li key={index}>{step}</li>
                    ))}
                  </ul>
                </>
              )}

              <button
                className="delete-btn"
                onClick={() => handleDelete(routine._id)}
              >
                Delete Routine
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Routines;
