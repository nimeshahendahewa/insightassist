// src/components/TeamCollaboration/CollaborationSchedule.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Clock, Users, Plus, MoreVertical, Edit, Trash2, Play, Pause } from 'lucide-react';
import { teamCollaborationAPI } from '../../services/api';

const CollaborationSchedule = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [schedules, setSchedules] = useState([]);
  const [filteredSchedules, setFilteredSchedules] = useState([]);
  const [currentTeam, setCurrentTeam] = useState('All Teams');
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(null);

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
    fetchSchedules();
  }, [currentTeam]);

  const fetchSchedules = async () => {
    try {
      setLoading(true);
      const response = await teamCollaborationAPI.getSchedules(currentTeam);
      setSchedules(response.data);
      setFilteredSchedules(response.data);
    } catch (error) {
      console.error('Error fetching schedules:', error);
      setSchedules([]);
      setFilteredSchedules([]);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  const handleAddSchedule = async (scheduleData) => {
    try {
      await teamCollaborationAPI.createSchedule(scheduleData);
      setShowAddModal(false);
      fetchSchedules(); // Refresh the list
    } catch (error) {
      console.error('Error creating schedule:', error);
      alert('Failed to create schedule. Please try again.');
    }
  };

  const handleEditSchedule = async (id, scheduleData) => {
    try {
      await teamCollaborationAPI.updateSchedule(id, scheduleData);
      setEditingSchedule(null);
      fetchSchedules(); // Refresh the list
    } catch (error) {
      console.error('Error updating schedule:', error);
      alert('Failed to update schedule. Please try again.');
    }
  };

  const handleDeleteSchedule = async (id) => {
    if (window.confirm('Are you sure you want to delete this schedule?')) {
      try {
        await teamCollaborationAPI.deleteSchedule(id);
        fetchSchedules(); // Refresh the list
      } catch (error) {
        console.error('Error deleting schedule:', error);
        alert('Failed to delete schedule. Please try again.');
      }
    }
  };

  const handleToggleStatus = async (schedule) => {
    try {
      const newStatus = schedule.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
      await teamCollaborationAPI.updateSchedule(schedule.id, { ...schedule, status: newStatus });
      fetchSchedules(); // Refresh the list
    } catch (error) {
      console.error('Error updating schedule status:', error);
      alert('Failed to update schedule status. Please try again.');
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

  const getFrequencyColor = (frequency) => {
    switch (frequency) {
      case 'WEEKLY': return 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-300';
      case 'BI_WEEKLY': return 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300';
      case 'MONTHLY': return 'bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300';
      default: return 'bg-gray-50 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getStatusColor = (status) => {
    return status === 'ACTIVE' 
      ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
      : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
  };

  const formatTime = (timeString) => {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDayOfWeek = (day) => {
    return day.charAt(0) + day.slice(1).toLowerCase();
  };

  const formatFrequency = (frequency) => {
    const frequencies = {
      'WEEKLY': 'Weekly',
      'BI_WEEKLY': 'Bi-weekly',
      'MONTHLY': 'Monthly'
    };
    return frequencies[frequency] || frequency;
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
                Collaboration Schedule
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                {currentTeam === 'All Teams' 
                  ? 'All collaboration sessions across teams' 
                  : `Collaboration schedule for ${currentTeam}`
                }
              </p>
            </div>
          </div>
          
          {/* Team Badge and Add Button */}
          <div className="flex items-center space-x-3">
            <div className={`px-4 py-2 rounded-full ${getTeamBadgeColor(currentTeam)} font-medium`}>
              <div className="flex items-center">
                <Clock size={16} className="mr-2" />
                {currentTeam}
              </div>
            </div>
            <button 
              onClick={() => setShowAddModal(true)}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus size={16} className="mr-2" />
              Add Schedule
            </button>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        )}

        {/* Schedules Count */}
        {!loading && (
          <div className="mb-6">
            <p className="text-gray-600 dark:text-gray-400">
              {filteredSchedules.length} collaboration schedule{filteredSchedules.length !== 1 ? 's' : ''}
            </p>
          </div>
        )}

        {/* Schedules Grid */}
        {!loading && (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredSchedules.map(schedule => (
              <div 
                key={schedule.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="p-6">
                  {/* Schedule Header */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(schedule.status)}`}>
                          {schedule.status === 'ACTIVE' ? 'Active' : 'Inactive'}
                        </span>
                        {schedule.team && (
                          <span className={`inline-block px-2 py-1 text-xs rounded-full ${getTeamBadgeColor(schedule.team.name)}`}>
                            {schedule.team.name}
                          </span>
                        )}
                        <span className={`inline-block px-2 py-1 text-xs rounded-full ${getFrequencyColor(schedule.frequency)}`}>
                          {formatFrequency(schedule.frequency)}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                        {schedule.title}
                      </h3>
                    </div>
                    <div className="flex items-center space-x-1">
                      <button 
                        onClick={() => handleToggleStatus(schedule)}
                        className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                        title={schedule.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
                      >
                        {schedule.status === 'ACTIVE' ? (
                          <Pause size={16} className="text-yellow-500" />
                        ) : (
                          <Play size={16} className="text-green-500" />
                        )}
                      </button>
                      <button 
                        onClick={() => setEditingSchedule(schedule)}
                        className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                        title="Edit"
                      >
                        <Edit size={16} className="text-blue-500" />
                      </button>
                      <button 
                        onClick={() => handleDeleteSchedule(schedule.id)}
                        className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                        title="Delete"
                      >
                        <Trash2 size={16} className="text-red-500" />
                      </button>
                    </div>
                  </div>

                  {/* Schedule Purpose */}
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                    {schedule.purpose}
                  </p>

                  {/* Schedule Details */}
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <Clock size={16} className="mr-3 text-gray-500" />
                      <span className="font-medium">{formatDayOfWeek(schedule.dayOfWeek)}</span>
                      <span className="mx-2">•</span>
                      <span>{formatTime(schedule.startTime)} - {formatTime(schedule.endTime)}</span>
                    </div>
                    
                    <div className="flex items-start text-sm text-gray-600 dark:text-gray-400">
                      <Users size={16} className="mr-3 text-gray-500 mt-0.5" />
                      <div>
                        <span className="font-medium">Team:</span>
                        <span className="ml-2">{schedule.team?.name || 'No team assigned'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredSchedules.length === 0 && (
          <div className="text-center py-12">
            <Clock size={64} className="mx-auto text-gray-400 dark:text-gray-600 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
              No collaboration schedules
            </h3>
            <p className="text-gray-500 dark:text-gray-500">
              {currentTeam === 'All Teams' 
                ? 'There are no collaboration schedules set up.' 
                : `No collaboration schedules found for ${currentTeam}.`
              }
            </p>
            <button 
              onClick={() => setShowAddModal(true)}
              className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Create First Schedule
            </button>
          </div>
        )}

        {/* Add/Edit Schedule Modal */}
        {(showAddModal || editingSchedule) && (
          <ScheduleModal
            schedule={editingSchedule}
            teams={['Team A', 'Team B', 'Team C']}
            onSave={editingSchedule ? handleEditSchedule : handleAddSchedule}
            onClose={() => {
              setShowAddModal(false);
              setEditingSchedule(null);
            }}
          />
        )}
      </div>
    </div>
  );
};

// Schedule Modal Component
const ScheduleModal = ({ schedule, teams, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    title: schedule?.title || '',
    team: schedule?.team?.name || '',
    dayOfWeek: schedule?.dayOfWeek || 'MONDAY',
    startTime: schedule?.startTime || '09:00',
    endTime: schedule?.endTime || '10:00',
    frequency: schedule?.frequency || 'WEEKLY',
    purpose: schedule?.purpose || '',
    status: schedule?.status || 'ACTIVE'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(schedule?.id, formData);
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
            {schedule ? 'Edit Schedule' : 'Add New Schedule'}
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
                  Day of Week
                </label>
                <select
                  name="dayOfWeek"
                  value={formData.dayOfWeek}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                >
                  <option value="MONDAY">Monday</option>
                  <option value="TUESDAY">Tuesday</option>
                  <option value="WEDNESDAY">Wednesday</option>
                  <option value="THURSDAY">Thursday</option>
                  <option value="FRIDAY">Friday</option>
                  <option value="SATURDAY">Saturday</option>
                  <option value="SUNDAY">Sunday</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Frequency
                </label>
                <select
                  name="frequency"
                  value={formData.frequency}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                >
                  <option value="WEEKLY">Weekly</option>
                  <option value="BI_WEEKLY">Bi-weekly</option>
                  <option value="MONTHLY">Monthly</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Start Time
                </label>
                <input
                  type="time"
                  name="startTime"
                  value={formData.startTime}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  End Time
                </label>
                <input
                  type="time"
                  name="endTime"
                  value={formData.endTime}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Purpose
              </label>
              <textarea
                name="purpose"
                value={formData.purpose}
                onChange={handleChange}
                rows="3"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                required
              />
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
                {schedule ? 'Update' : 'Create'} Schedule
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CollaborationSchedule;