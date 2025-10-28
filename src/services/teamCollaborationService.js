import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/team-collaboration';

const teamCollaborationService = {
  // Get dashboard statistics
  getTeamStats: async (team = null) => {
    try {
      const params = team ? { team } : {};
      const response = await axios.get(`${API_BASE_URL}/stats`, { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching team stats:', error);
      throw error;
    }
  },

  // Get team members
  getTeamMembers: async (team = null) => {
    try {
      const params = team ? { team } : {};
      const response = await axios.get(`${API_BASE_URL}/team-members`, { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching team members:', error);
      throw error;
    }
  },

  // Get projects
  getProjects: async (team = null) => {
    try {
      const params = team ? { team } : {};
      const response = await axios.get(`${API_BASE_URL}/projects`, { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching projects:', error);
      throw error;
    }
  },

  // Get team activities
  getTeamActivities: async (team = null) => {
    try {
      const params = team ? { team } : {};
      const response = await axios.get(`${API_BASE_URL}/activities`, { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching team activities:', error);
      throw error;
    }
  },

  // Get meetings
  getMeetings: async (team = null) => {
    try {
      const params = team ? { team } : {};
      const response = await axios.get(`${API_BASE_URL}/meetings`, { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching meetings:', error);
      throw error;
    }
  },

  // Get collaboration schedules
  getCollaborationSchedules: async (team = null) => {
    try {
      const params = team ? { team } : {};
      const response = await axios.get(`${API_BASE_URL}/collaboration-schedules`, { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching collaboration schedules:', error);
      throw error;
    }
  },

  // Get deadlines
  getDeadlines: async (team = null) => {
    try {
      const params = team ? { team } : {};
      const response = await axios.get(`${API_BASE_URL}/deadlines`, { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching deadlines:', error);
      throw error;
    }
  }
};

export default teamCollaborationService;