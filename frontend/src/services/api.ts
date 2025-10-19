/**
 * API Service Layer
 * Handles all HTTP requests to the backend API
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper function to get auth token
const getAuthToken = (): string | null => {
  return localStorage.getItem('token');
};

// Helper function to handle API responses
const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'An error occurred' }));
    throw new Error(error.error || error.message || 'Request failed');
  }
  return response.json();
};

// Helper function to make authenticated requests
const fetchWithAuth = async (url: string, options: RequestInit = {}) => {
  const token = getAuthToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers,
    credentials: 'include',
  });

  return handleResponse(response);
};

// Auth API
export const authAPI = {
  register: async (data: { name: string; email: string; password: string }) => {
    return fetchWithAuth('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  login: async (data: { email: string; password: string }) => {
    return fetchWithAuth('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  getCurrentUser: async () => {
    return fetchWithAuth('/auth/me');
  },
};

// Goals API
export const goalsAPI = {
  createGoal: async (data: { text?: string; goal_name?: string; amount?: number; duration_months?: number; category?: string; notes?: string }) => {
    return fetchWithAuth('/goals', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  getAllGoals: async () => {
    return fetchWithAuth('/goals');
  },

  getGoal: async (id: string) => {
    return fetchWithAuth(`/goals/${id}`);
  },

  updateGoal: async (id: string, data: Partial<{ goal_name: string; amount: number; duration_months: number; progress: number; category: string; notes: string }>) => {
    return fetchWithAuth(`/goals/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  updateProgress: async (id: string, amount: number) => {
    return fetchWithAuth(`/goals/${id}/progress`, {
      method: 'POST',
      body: JSON.stringify({ amount }),
    });
  },

  deleteGoal: async (id: string) => {
    return fetchWithAuth(`/goals/${id}`, {
      method: 'DELETE',
    });
  },

  getStats: async () => {
    return fetchWithAuth('/goals/stats');
  },
};

// Health check
export const healthCheck = async () => {
  const response = await fetch(`${API_BASE_URL}/health`, {
    credentials: 'include',
  });
  return handleResponse(response);
};
