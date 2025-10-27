// src/components/TeamCollaboration/Deadlines.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Calendar, Flag, AlertTriangle, CheckCircle, Clock, Plus, MoreVertical, Edit, Trash2 } from 'lucide-react';
import { teamCollaborationAPI } from '../../services/api';

const Deadlines = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [deadlines, setDeadlines] = useState([]);
  const [filteredDeadlines, setFilteredDeadlines] = useState([]);
  const [currentTeam, setCurrentTeam] = useState('All Teams');
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingDeadline, setEditingDeadline] = useState(null);

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const teamFromUrl = urlParams.get('team');
    
    if (teamFromUrl) {
      setCurrentTeam(teamFromUrl);
    } else {
      setCurrentTeam('All Teams');
    }
  }, [location.search]);

  useEffect(() => {
    fetchDeadlines();
  }, [currentTeam]);

  const fetchDeadlines = async () => {
    try {
      setLoading(true);
      const response = await teamCollaborationAPI.getDeadlines(currentTeam);
      setDeadlines(response.data);
      setFilteredDeadlines(response.data);
    } catch (error) {
      console.error('Error fetching deadlines:', error);
      setDeadlines([]);
      setFilteredDeadlines([]);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  const handleAddDeadline = async (deadlineData) => {
    try {
      await teamCollaborationAPI.createDeadline(deadlineData);
      setShowAddModal(false);
      fetchDeadlines(); // Refresh the list
    } catch (error) {
      console.error('Error creating deadline:', error);
      alert('Failed to create deadline. Please try again.');
    }
  };

  const handleEditDeadline = async (id, deadlineData) => {
    try {
      await teamCollaborationAPI.updateDeadline(id, deadlineData);
      setEditingDeadline(null);
      fetchDeadlines(); // Refresh the list
    } catch (error) {
      console.error('Error updating deadline:', error);
      alert('Failed to update deadline. Please try again.');
    }
  };

  const handleDeleteDeadline = async (id) => {
    if (window.confirm('Are you sure you want to delete this deadline?')) {
      try {
        await teamCollaborationAPI.deleteDeadline(id);
        fetchDeadlines(); // Refresh the list
      } catch (error) {
        console.error('Error deleting deadline:', error);
        alert('Failed to delete deadline. Please try again.');
      }
    }
  };

  const handleMarkComplete = async (deadline) => {
    try {
      await teamCollaborationAPI.updateDeadline(deadline.id, { 
        ...deadline, 
        status: 'COMPLETED' 
      });
      fetchDeadlines(); // Refresh the list
    } catch (error) {
      console.error('Error updating deadline status:', error);
      alert('Failed to update deadline status. Please try again.');
    }
  };

  const getTeamBadgeColor = (team) => {
    switch (team) {
      case 'Team A': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      case 'Team B': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'Team C': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'HIGH': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'LOW': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'COMPLETED': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'OVERDUE': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      case 'PENDING': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'COMPLETED': return <CheckCircle size={16} className="text-green-500" />;
      case 'OVERDUE': return <AlertTriangle size={16} className="text-red-500" />;
      case 'PENDING': return <Clock size={16} className="text-blue-500" />;
      default: return <Flag size={16} className="text-gray-500" />;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      weekday: 'short'
    });
  };

  const getDaysRemaining = (deadlineDate) => {
    const today = new Date();
    const deadline = new Date(deadlineDate);
    const diffTime = deadline - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const isOverdue = (deadlineDate) => {
    return new Date(deadlineDate) < new Date();
  };

  const getPriorityLabel = (priority) => {
    const priorities = {
      'HIGH': 'High',
      'MEDIUM': 'Medium',
      'LOW': 'Low'
    };
    return priorities[priority] || priority;
  };

  const getStatusLabel = (status) => {
    const statuses = {
      'PENDING': 'Pending',
      'COMPLETED': 'Completed',
      'OVERDUE': 'Overdue'
    };
    return statuses[status] || status;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <button 
              onClick={handleBack}
              className="mr-4 p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              <ArrowLeft size={20} className="text-gray-600 dark:text-gray-400" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
                Deadlines
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                {currentTeam === 'All Teams' 
                  ? 'All project deadlines across teams' 
                  : `Deadlines for ${currentTeam}`
                }
              </p>
            </div>
          </div>
          
          {/* Team Badge and Add Button */}
          <div className="flex items-center space-x-3">
            <div className={`px-4 py-2 rounded-full ${getTeamBadgeColor(currentTeam)} font-medium`}>
              <div className="flex items-center">
                <Calendar size={16} className="mr-2" />
                {currentTeam}
              </div>
            </div>
            <button 
              onClick={() => setShowAddModal(true)}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus size={16} className="mr-2" />
              Add Deadline
            </button>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        )}

        {/* Deadlines Count */}
        {!loading && (
          <div className="mb-6">
            <p className="text-gray-600 dark:text-gray-400">
              {filteredDeadlines.length} deadline{filteredDeadlines.length !== 1 ? 's' : ''}
            </p>
          </div>
        )}

        {/* Deadlines Grid */}
        {!loading && (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredDeadlines.map(deadline => {
              const daysRemaining = getDaysRemaining(deadline.deadlineDate);
              const overdue = isOverdue(deadline.deadlineDate);
              
              return (
                <div 
                  key={deadline.id}
                  className={`bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-shadow ${
                    deadline.status === 'OVERDUE' ? 'border-l-4 border-red-500' : 
                    deadline.status === 'COMPLETED' ? 'border-l-4 border-green-500' : 
                    'border-l-4 border-blue-500'
                  }`}
                >
                  <div className="p-6">
                    {/* Deadline Header */}
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(deadline.status)}`}>
                            {getStatusIcon(deadline.status)}
                            <span className="ml-1">{getStatusLabel(deadline.status)}</span>
                          </span>
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(deadline.priority)}`}>
                            <Flag size={12} className="mr-1" />
                            {getPriorityLabel(deadline.priority)}
                          </span>
                          {deadline.team && (
                            <span className={`inline-block px-2 py-1 text-xs rounded-full ${getTeamBadgeColor(deadline.team.name)}`}>
                              {deadline.team.name}
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                          {deadline.title}
                        </h3>
                      </div>
                      <div className="flex items-center space-x-1">
                        {deadline.status !== 'COMPLETED' && (
                          <button 
                            onClick={() => handleMarkComplete(deadline)}
                            className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                            title="Mark Complete"
                          >
                            <CheckCircle size={16} className="text-green-500" />
                          </button>
                        )}
                        <button 
                          onClick={() => setEditingDeadline(deadline)}
                          className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                          title="Edit"
                        >
                          <Edit size={16} className="text-blue-500" />
                        </button>
                        <button 
                          onClick={() => handleDeleteDeadline(deadline.id)}
                          className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                          title="Delete"
                        >
                          <Trash2 size={16} className="text-red-500" />
                        </button>
                      </div>
                    </div>

                    {/* Deadline Description */}
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                      {deadline.description}
                    </p>

                    {/* Deadline Details */}
                    <div className="space-y-3">
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <Calendar size={16} className="mr-3 text-gray-500" />
                        <span className="font-medium">Due:</span>
                        <span className="ml-2">{formatDate(deadline.deadlineDate)}</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                          <Clock size={16} className="mr-3 text-gray-500" />
                          {deadline.status === 'COMPLETED' ? (
                            <span className="text-green-600 dark:text-green-400">Completed</span>
                          ) : overdue ? (
                            <span className="text-red-600 dark:text-red-400">
                              Overdue by {Math.abs(daysRemaining)} days
                            </span>
                          ) : (
                            <span className={daysRemaining <= 3 ? 'text-orange-600 dark:text-orange-400' : 'text-gray-600 dark:text-gray-400'}>
                              {daysRemaining} days remaining
                            </span>
                          )}
                        </div>
                        
                        {deadline.project && (
                          <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                            {deadline.project.name}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredDeadlines.length === 0 && (
          <div className="text-center py-12">
            <Calendar size={64} className="mx-auto text-gray-400 dark:text-gray-600 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
              No deadlines found
            </h3>
            <p className="text-gray-500 dark:text-gray-500">
              {currentTeam === 'All Teams' 
                ? 'There are no deadlines set up.' 
                : `No deadlines found for ${currentTeam}.`
              }
            </p>
            <button 
              onClick={() => setShowAddModal(true)}
              className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Create First Deadline
            </button>
          </div>
        )}

        {/* Add/Edit Deadline Modal */}
        {(showAddModal || editingDeadline) && (
          <DeadlineModal
            deadline={editingDeadline}
            teams={['Team A', 'Team B', 'Team C']}
            onSave={editingDeadline ? handleEditDeadline : handleAddDeadline}
            onClose={() => {
              setShowAddModal(false);
              setEditingDeadline(null);
            }}
          />
        )}
      </div>
    </div>
  );
};

// Deadline Modal Component
const DeadlineModal = ({ deadline, teams, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    title: deadline?.title || '',
    description: deadline?.description || '',
    team: deadline?.team?.name || '',
    projectId: deadline?.project?.id || '',
    deadlineDate: deadline?.deadlineDate ? new Date(deadline.deadlineDate).toISOString().split('T')[0] : '',
    priority: deadline?.priority || 'MEDIUM',
    status: deadline?.status || 'PENDING'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(deadline?.id, formData);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-md">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            {deadline ? 'Edit Deadline' : 'Add New Deadline'}
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Title
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="3"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Team
              </label>
              <select
                name="team"
                value={formData.team}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                required
              >
                <option value="">Select Team</option>
                {teams.map(team => (
                  <option key={team} value={team}>{team}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Deadline Date
                </label>
                <input
                  type="date"
                  name="deadlineDate"
                  value={formData.deadlineDate}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Priority
                </label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                >
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {deadline ? 'Update' : 'Create'} Deadline
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Deadlines;