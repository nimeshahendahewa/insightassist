// src/components/TeamCollaboration/TeamActivities.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Activity, User, Calendar, MessageSquare, FileText, CheckCircle, Clock, AlertCircle, MoreVertical } from 'lucide-react';
import { teamCollaborationAPI } from '../../services/api';

const TeamActivities = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activities, setActivities] = useState([]);
  const [filteredActivities, setFilteredActivities] = useState([]);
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
    fetchActivities();
  }, [currentTeam]);

  const fetchActivities = async () => {
    try {
      setLoading(true);
      const response = await teamCollaborationAPI.getActivities(currentTeam);
      setActivities(response.data);
      setFilteredActivities(response.data);
    } catch (error) {
      console.error('Error fetching activities:', error);
      setActivities([]);
      setFilteredActivities([]);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'COMPLETED':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'IN_PROGRESS':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'PENDING':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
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

  const getActivityTypeColor = (type) => {
    switch (type) {
      case 'PROJECT_UPDATE': return 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300';
      case 'MEETING': return 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-300';
      case 'CODE_REVIEW': return 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-300';
      case 'DISCUSSION': return 'bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300';
      case 'DOCUMENTATION': return 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-300';
      case 'ISSUE': return 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-300';
      case 'DEPLOYMENT': return 'bg-teal-50 text-teal-700 dark:bg-teal-900/20 dark:text-teal-300';
      case 'TESTING': return 'bg-cyan-50 text-cyan-700 dark:bg-cyan-900/20 dark:text-cyan-300';
      case 'PLANNING': return 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-300';
      default: return 'bg-gray-50 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return `Today at ${date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
    } else if (diffDays === 1) {
      return `Yesterday at ${date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
    } else {
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  };

  const getActivityTypeLabel = (type) => {
    const labels = {
      'PROJECT_UPDATE': 'Project Update',
      'MEETING': 'Meeting',
      'CODE_REVIEW': 'Code Review',
      'DISCUSSION': 'Discussion',
      'DOCUMENTATION': 'Documentation',
      'ISSUE': 'Issue',
      'DEPLOYMENT': 'Deployment',
      'TESTING': 'Testing',
      'PLANNING': 'Planning'
    };
    return labels[type] || type;
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'PROJECT_UPDATE':
        return <CheckCircle size={16} className="text-blue-500" />;
      case 'MEETING':
        return <Calendar size={16} className="text-orange-500" />;
      case 'CODE_REVIEW':
        return <CheckCircle size={16} className="text-green-500" />;
      case 'DISCUSSION':
        return <MessageSquare size={16} className="text-purple-500" />;
      case 'DOCUMENTATION':
        return <FileText size={16} className="text-indigo-500" />;
      case 'ISSUE':
        return <AlertCircle size={16} className="text-red-500" />;
      case 'DEPLOYMENT':
        return <CheckCircle size={16} className="text-teal-500" />;
      case 'TESTING':
        return <CheckCircle size={16} className="text-cyan-500" />;
      case 'PLANNING':
        return <Calendar size={16} className="text-amber-500" />;
      default:
        return <Activity size={16} className="text-gray-500" />;
    }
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
                Team Activities
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                {currentTeam === 'All Teams' 
                  ? 'Recent activities across all teams' 
                  : `Recent activities for ${currentTeam}`
                }
              </p>
            </div>
          </div>
          
          {/* Team Badge */}
          <div className={`px-4 py-2 rounded-full ${getTeamBadgeColor(currentTeam)} font-medium`}>
            <div className="flex items-center">
              <Activity size={16} className="mr-2" />
              {currentTeam}
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        )}

        {/* Activities Count */}
        {!loading && (
          <div className="mb-6">
            <p className="text-gray-600 dark:text-gray-400">
              Showing {filteredActivities.length} recent activit{filteredActivities.length !== 1 ? 'ies' : 'y'}
            </p>
          </div>
        )}

        {/* Activities Timeline */}
        {!loading && (
          <div className="space-y-4">
            {filteredActivities.map((activity) => (
              <div 
                key={activity.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    {/* Activity Icon */}
                    <div className="p-2 rounded-full bg-blue-100 dark:bg-blue-900/30">
                      {getActivityIcon(activity.type)}
                    </div>
                    
                    {/* Activity Content */}
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                          {activity.title}
                        </h3>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(activity.status)}`}>
                          <span className="capitalize">{activity.status.toLowerCase().replace('_', ' ')}</span>
                        </span>
                        {activity.team && (
                          <span className={`inline-block px-2 py-1 text-xs rounded-full ${getTeamBadgeColor(activity.team.name)}`}>
                            {activity.team.name}
                          </span>
                        )}
                        <span className={`inline-block px-2 py-1 text-xs rounded-full ${getActivityTypeColor(activity.type)}`}>
                          {getActivityTypeLabel(activity.type)}
                        </span>
                      </div>
                      
                      <p className="text-gray-600 dark:text-gray-300 mb-3">
                        {activity.description}
                      </p>
                      
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                        <User size={14} className="mr-1" />
                        <span className="mr-4">{activity.user?.name || 'Unknown User'}</span>
                        <Calendar size={14} className="mr-1" />
                        <span>{formatDate(activity.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <button className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                    <MoreVertical size={16} className="text-gray-500 dark:text-gray-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredActivities.length === 0 && (
          <div className="text-center py-12">
            <Activity size={64} className="mx-auto text-gray-400 dark:text-gray-600 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
              No activities found
            </h3>
            <p className="text-gray-500 dark:text-gray-500">
              {currentTeam === 'All Teams' 
                ? 'There are no recent activities available.' 
                : `No recent activities found for ${currentTeam}.`
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeamActivities;