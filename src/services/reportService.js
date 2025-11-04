import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/reports';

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
    const response = await axios.post(`${API_BASE_URL}/upload`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  downloadReport: async (id) => {
    const response = await axios.get(`${API_BASE_URL}/${id}/download`, {
      responseType: 'blob',
    });
    return response.data;
  },

  viewReport: async (id) => {
    const response = await axios.get(`${API_BASE_URL}/${id}/view`, {
      responseType: 'blob',
    });
    return response.data;
  },

  deleteReport: async (id) => {
    await axios.delete(`${API_BASE_URL}/${id}`);
  },
};

export default reportService;