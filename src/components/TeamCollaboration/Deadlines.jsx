import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Target, Calendar, AlertCircle, CheckCircle, Clock, MoreVertical } from 'lucide-react';
import teamCollaborationService from '../../services/teamCollaborationService';

const Deadlines = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [deadlines, setDeadlines] = useState([]);
  const [filteredDeadlines, setFilteredDeadlines] = useState([]);
  const [currentTeam, setCurrentTeam] = useState('All Teams');
  const [loading, setLoading] = useState(true);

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
  }, []);

  // Filter deadlines based on current team
  useEffect(() => {
    if (currentTeam === 'All Teams') {
      setFilteredDeadlines(deadlines);
    } else {
      const filtered = deadlines.filter(deadline => deadline.team.name === currentTeam);
      setFilteredDeadlines(filtered);
    }
  }, [deadlines, currentTeam]);

  const fetchDeadlines = async () => {
    try {
      setLoading(true);
      const deadlinesData = await teamCollaborationService.getDeadlines();
      setDeadlines(deadlinesData);
    } catch (error) {
      console.error('Error fetching deadlines:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  const getTeamBadgeColor = (teamName) => {
    switch (teamName) {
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
      case 'PENDING': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      case 'COMPLETED': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'OVERDUE': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'COMPLETED':
        return <CheckCircle size={16} className="text-green-500" />;
      case 'OVERDUE':
        return <AlertCircle size={16} className="text-red-500" />;
      case 'PENDING':
        return <Clock size={16} className="text-blue-500" />;
      default:
        return <Clock size={16} className="text-gray-500" />;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const isOverdue = (deadlineDate) => {
    return new Date(deadlineDate) < new Date();
  };

  const getPriorityLabel = (priority) => {
    const labels = {
      'HIGH': 'High',
      'MEDIUM': 'Medium',
      'LOW': 'Low'
    };
    return labels[priority] || priority.toLowerCase();
  };

  const getStatusLabel = (status) => {
    const labels = {
      'PENDING': 'Pending',
      'COMPLETED': 'Completed',
      'OVERDUE': 'Overdue'
    };
    return labels[status] || status.toLowerCase();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading deadlines...</p>
        </div>
      </div>
    );
  }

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
          
          {/* Team Badge */}
          <div className={`px-4 py-2 rounded-full ${getTeamBadgeColor(currentTeam)} font-medium`}>
            <div className="flex items-center">
              <Target size={16} className="mr-2" />
              {currentTeam}
            </div>
          </div>
        </div>

        {/* Deadlines Count */}
        <div className="mb-6">
          <p className="text-gray-600 dark:text-gray-400">
            {filteredDeadlines.length} deadline{filteredDeadlines.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Deadlines Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredDeadlines.map(deadline => (
            <div 
              key={deadline.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-shadow"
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
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${getTeamBadgeColor(deadline.team.name)}`}>
                        {deadline.team.name}
                      </span>
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${getPriorityColor(deadline.priority)}`}>
                        {getPriorityLabel(deadline.priority)}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                      {deadline.title}
                    </h3>
                  </div>
                  <button className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                    <MoreVertical size={16} className="text-gray-500 dark:text-gray-400" />
                  </button>
                </div>

                {/* Deadline Description */}
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                  {deadline.description}
                </p>

                {/* Project Reference */}
                {deadline.project && (
                  <div className="mb-4">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Project: </span>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {deadline.project.name}
                    </span>
                  </div>
                )}

                {/* Deadline Date */}
                <div className="flex items-center pt-4 border-t border-gray-200 dark:border-gray-700">
                  <Calendar size={16} className="text-gray-500 dark:text-gray-400 mr-2" />
                  <span className={`text-sm ${isOverdue(deadline.deadlineDate) && deadline.status !== 'COMPLETED' ? 'text-red-600 dark:text-red-400' : 'text-gray-600 dark:text-gray-400'}`}>
                    Due {formatDate(deadline.deadlineDate)}
                    {isOverdue(deadline.deadlineDate) && deadline.status !== 'COMPLETED' && ' (Overdue)'}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2 mt-4">
                  <button className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition-colors text-xs font-medium">
                    Mark Complete
                  </button>
                  <button className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-2 px-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-xs font-medium">
                    Edit Deadline
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredDeadlines.length === 0 && (
          <div className="text-center py-12">
            <Target size={64} className="mx-auto text-gray-400 dark:text-gray-600 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
              No deadlines found
            </h3>
            <p className="text-gray-500 dark:text-gray-500">
              {currentTeam === 'All Teams' 
                ? 'There are no deadlines available.' 
                : `No deadlines found for ${currentTeam}.`
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Deadlines;