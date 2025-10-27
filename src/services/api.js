import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api';

// Create axios instance with default configuration
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

// Request interceptor to add auth token if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
 
    // Add timestamp to avoid caching
    if (config.method === 'get') {
      config.params = {
        ...config.params,
        _t: Date.now()
      };
    }
 
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const errorMessage = error.response?.data?.message || error.message || 'An error occurred';
 
    console.error('API Error:', {
      message: errorMessage,
      status: error.response?.status,
      url: error.config?.url,
      method: error.config?.method
    });
 
    // Handle specific error cases
    if (error.response?.status === 401) {
      // Unauthorized - redirect to login
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      window.location.href = '/login';
    } else if (error.response?.status === 403) {
      console.error('Access forbidden');
    } else if (error.response?.status === 404) {
      console.error('Resource not found');
    } else if (error.response?.status === 500) {
      console.error('Internal server error');
    } else if (error.code === 'NETWORK_ERROR') {
      console.error('Network error - please check your connection');
    } else if (error.code === 'TIMEOUT_ERROR') {
      console.error('Request timeout - server is taking too long to respond');
    }
 
    return Promise.reject(error);
  }
);

// Team Collaboration API endpoints
export const teamCollaborationAPI = {
  // Teams
  getTeams: () => api.get('/team-collaboration/teams'),
  getTeamById: (id) => api.get(`/team-collaboration/teams/${id}`),
 
  // Team Members
  getTeamMembers: (team) => {
    const params = team && team !== 'All Teams' ? { team } : {};
    return api.get('/team-collaboration/team-members', { params });
  },
  getTeamMemberById: (id) => api.get(`/team-collaboration/team-members/${id}`),
  createTeamMember: (data) => api.post('/team-collaboration/team-members', data),
  updateTeamMember: (id, data) => api.put(`/team-collaboration/team-members/${id}`, data),
  deleteTeamMember: (id) => api.delete(`/team-collaboration/team-members/${id}`),
 
  // Projects
  getProjects: (team) => {
    const params = team && team !== 'All Teams' ? { team } : {};
    return api.get('/team-collaboration/projects', { params });
  },
  getProjectById: (id) => api.get(`/team-collaboration/projects/${id}`),
  createProject: (data) => api.post('/team-collaboration/projects', data),
  updateProject: (id, data) => api.put(`/team-collaboration/projects/${id}`, data),
  deleteProject: (id) => api.delete(`/team-collaboration/projects/${id}`),
 
  // Activities
  getActivities: (team) => {
    const params = team && team !== 'All Teams' ? { team } : {};
    return api.get('/team-collaboration/activities', { params });
  },
  getActivityById: (id) => api.get(`/team-collaboration/activities/${id}`),
  createActivity: (data) => api.post('/team-collaboration/activities', data),
 
  // Meetings
  getMeetings: (team) => {
    const params = team && team !== 'All Teams' ? { team } : {};
    return api.get('/team-collaboration/meetings', { params });
  },
  getMeetingById: (id) => api.get(`/team-collaboration/meetings/${id}`),
  createMeeting: (data) => api.post('/team-collaboration/meetings', data),
  updateMeeting: (id, data) => api.put(`/team-collaboration/meetings/${id}`, data),
  deleteMeeting: (id) => api.delete(`/team-collaboration/meetings/${id}`),
 
  // Collaboration Schedules
  getSchedules: (team) => {
    const params = team && team !== 'All Teams' ? { team } : {};
    return api.get('/team-collaboration/schedules', { params });
  },
  getScheduleById: (id) => api.get(`/team-collaboration/schedules/${id}`),
  createSchedule: (data) => api.post('/team-collaboration/schedules', data),
  updateSchedule: (id, data) => api.put(`/team-collaboration/schedules/${id}`, data),
  deleteSchedule: (id) => api.delete(`/team-collaboration/schedules/${id}`),
 
  // Deadlines
  getDeadlines: (team) => {
    const params = team && team !== 'All Teams' ? { team } : {};
    return api.get('/team-collaboration/deadlines', { params });
  },
  getDeadlineById: (id) => api.get(`/team-collaboration/deadlines/${id}`),
  createDeadline: (data) => api.post('/team-collaboration/deadlines', data),
  updateDeadline: (id, data) => api.put(`/team-collaboration/deadlines/${id}`, data),
  deleteDeadline: (id) => api.delete(`/team-collaboration/deadlines/${id}`),
 
  // Dashboard Stats
  getDashboardStats: (team) => {
    const params = { team: team || 'All Teams' };
    return api.get('/team-collaboration/dashboard-stats', { params });
  },
};

// Auth API endpoints
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  signup: (userData) => api.post('/auth/signup', userData),
  logout: () => api.post('/auth/logout'),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
};

// File Upload API
export const fileAPI = {
  upload: (file, onProgress = null) => {
    const formData = new FormData();
    formData.append('file', file);
 
    return api.post('/files/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onProgress(percentCompleted);
        }
      },
    });
  },
 
  delete: (fileId) => api.delete(`/files/${fileId}`),
};

// Utility functions for API calls
export const apiUtils = {
  // Handle API errors gracefully
  handleError: (error) => {
    if (error.response) {
      // Server responded with error status
      return {
        message: error.response.data?.message || 'An error occurred',
        status: error.response.status,
        data: error.response.data,
        isNetworkError: false,
      };
    } else if (error.request) {
      // Request made but no response received
      return {
        message: 'Network error. Please check your internet connection.',
        status: 0,
        isNetworkError: true,
      };
    } else {
      // Something else happened
      return {
        message: error.message || 'An unexpected error occurred',
        status: -1,
        isNetworkError: false,
      };
    }
  },

  // Generic API call with error handling
  call: async (apiFunction, ...args) => {
    try {
      const response = await apiFunction(...args);
      return {
        success: true,
        data: response.data,
        status: response.status,
        headers: response.headers
      };
    } catch (error) {
      const errorInfo = apiUtils.handleError(error);
      return {
        success: false,
        error: errorInfo
      };
    }
  },

  // Retry mechanism for failed requests
  callWithRetry: async (apiFunction, maxRetries = 3, ...args) => {
    let lastError;
 
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        const response = await apiFunction(...args);
        return { success: true, data: response.data, attempts: attempt };
      } catch (error) {
        lastError = error;
 
        // Don't retry on 4xx errors (except 429 - too many requests)
        if (error.response && error.response.status >= 400 && error.response.status < 500 && error.response.status !== 429) {
          break;
        }
 
        // Wait before retrying (exponential backoff)
        if (attempt < maxRetries) {
          const delay = Math.min(1000 * Math.pow(2, attempt), 30000); // Max 30 seconds
          await new Promise(resolve => setTimeout(resolve, delay));
        }
      }
    }
 
    return {
      success: false,
      error: apiUtils.handleError(lastError),
      attempts: maxRetries
    };
  },

  // Cancel token for cancelling requests
  createCancelToken: () => {
    return axios.CancelToken.source();
  },

  // Check if error is a cancellation
  isCancel: (error) => {
    return axios.isCancel(error);
  }
};

// Custom hook for API calls (can be used in components)
export const useApi = () => {
  const callApi = async (apiFunction, ...args) => {
    return await apiUtils.call(apiFunction, ...args);
  };

  const callApiWithRetry = async (apiFunction, maxRetries = 3, ...args) => {
    return await apiUtils.callWithRetry(apiFunction, maxRetries, ...args);
  };

  return {
    callApi,
    callApiWithRetry,
    createCancelToken: apiUtils.createCancelToken,
    isCancel: apiUtils.isCancel
  };
};

// Default export
export default api;