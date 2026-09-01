const API_BASE_URL = 'http://localhost:5000/api';

export const apiCall = async (endpoint, options = {}) => {
  const token = localStorage.getItem('pacepal_token');
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'API request failed');
  }

  return response.json();
};

// Auth API
export const auth = {
  register: (name, email, password) =>
    apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    }),

  login: (email, password) =>
    apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  getCurrentUser: () => apiCall('/auth/me'),
};

// Habits API
export const habits = {
  getAll: () => apiCall('/habits'),

  create: (habitData) =>
    apiCall('/habits', {
      method: 'POST',
      body: JSON.stringify(habitData),
    }),

  update: (id, habitData) =>
    apiCall(`/habits/${id}`, {
      method: 'PUT',
      body: JSON.stringify(habitData),
    }),

  delete: (id) =>
    apiCall(`/habits/${id}`, {
      method: 'DELETE',
    }),

  toggle: (id, date) =>
    apiCall(`/habits/${id}/toggle`, {
      method: 'POST',
      body: JSON.stringify({ date }),
    }),
};

// Routines API
export const routines = {
  getAll: () => apiCall('/routines'),

  create: (routineData) =>
    apiCall('/routines', {
      method: 'POST',
      body: JSON.stringify(routineData),
    }),

  update: (id, routineData) =>
    apiCall(`/routines/${id}`, {
      method: 'PUT',
      body: JSON.stringify(routineData),
    }),

  delete: (id) =>
    apiCall(`/routines/${id}`, {
      method: 'DELETE',
    }),
};
