import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/reports';

const reportService = {
  getAllReports: async () => {
    try {
      const response = await axios.get(API_BASE_URL);
      return response.data;
    } catch (error) {
      console.error('Error fetching reports:', error);
      throw error;
    }
  },

  getReportsByType: async (type) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/type/${type}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching reports by type:', error);
      throw error;
    }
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
      console.error('Error uploading report:', error);
      throw error;
    }
  },

  downloadReport: async (id) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/${id}/download`, {
        responseType: 'blob',
      });
      return response.data;
    } catch (error) {
      console.error('Error downloading report:', error);
      throw error;
    }
  },

  viewReport: async (id) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/${id}/view`, {
        responseType: 'blob',
      });
      return response.data;
    } catch (error) {
      console.error('Error viewing report:', error);
      throw error;
    }
  },

  deleteReport: async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/${id}`);
    } catch (error) {
      console.error('Error deleting report:', error);
      throw error;
    }
  },
};

export default reportService;