import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/reports';

// Get the current user from localStorage or your auth context
const getCurrentUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

const reportService = {
  getAllReports: async () => {
    const response = await axios.get(API_BASE_URL);
    return response.data;
  },

  getReportsByType: async (type) => {
    const response = await axios.get(`${API_BASE_URL}/type/${type}`);
    return response.data;
  },

  uploadReport: async (formData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/upload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.error('Upload error details:', error.response?.data || error.message);
      throw error;
    }
  },

  downloadReport: async (reportId) => {
    const response = await axios.get(`${API_BASE_URL}/download/${reportId}`, {
      responseType: 'blob',
    });
    return response;
  },

  deleteReport: async (reportId) => {
    const user = getCurrentUser();
    if (!user) {
      throw new Error('User not authenticated');
    }

    const response = await axios.delete(`${API_BASE_URL}/${reportId}`, {
      headers: {
        'User-Email': user.email || user.name // Use email if available, otherwise use name
      }
    });
    return response.data;
  },
};

export default reportService;