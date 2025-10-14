import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Activity, User, Calendar, MessageSquare, FileText, CheckCircle, Clock, AlertCircle, MoreVertical } from 'lucide-react';

const TeamActivities = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activities, setActivities] = useState([]);
  const [filteredActivities, setFilteredActivities] = useState([]);
  const [currentTeam, setCurrentTeam] = useState('All Teams');

  // Get team from URL query parameters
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
    // Mock data for team activities
    const mockActivities = [
      {
        id: 1,
        type: 'project_update',
        title: 'E-commerce Platform - Phase 1 Completed',
        description: 'Completed the user authentication module and payment gateway integration',
        team: 'Team A',
        user: 'WS Perera',
        timestamp: '2025-01-15T10:30:00',
        status: 'completed',
        icon: <CheckCircle size={16} />,
        color: 'text-green-500'
      },
      {
        id: 2,
        type: 'meeting',
        title: 'Sprint Planning Meeting',
        description: 'Weekly sprint planning for mobile app development',
        team: 'Team A',
        user: 'Michael Chen',
        timestamp: '2025-01-15T09:00:00',
        status: 'completed',
        icon: <Calendar size={16} />,
        color: 'text-blue-500'
      },
      {
        id: 3,
        type: 'code_review',
        title: 'Pull Request Merged',
        description: 'Merged PR #45 for dashboard analytics feature',
        team: 'Team B',
        user: 'S.S Bandara',
        timestamp: '2025-01-14T16:45:00',
        status: 'completed',
        icon: <CheckCircle size={16} />,
        color: 'text-green-500'
      },
      {
        id: 4,
        type: 'discussion',
        title: 'UI Design Discussion',
        description: 'Discussed new color scheme and typography for the platform',
        team: 'Team B',
        user: 'Y.S.Gamage',
        timestamp: '2025-01-14T14:20:00',
        status: 'in-progress',
        icon: <MessageSquare size={16} />,
        color: 'text-yellow-500'
      },
      {
        id: 5,
        type: 'documentation',
        title: 'API Documentation Updated',
        description: 'Updated API documentation for new endpoints',
        team: 'Team C',
        user: 'Narada Bandara',
        timestamp: '2025-01-14T11:15:00',
        status: 'completed',
        icon: <FileText size={16} />,
        color: 'text-purple-500'
      },
      {
        id: 6,
        type: 'issue',
        title: 'Bug Report - Login Issue',
        description: 'Reported issue with login on mobile devices',
        team: 'Team A',
        user: 'K.K.G.Sumathipala',
        timestamp: '2025-01-13T15:30:00',
        status: 'pending',
        icon: <AlertCircle size={16} />,
        color: 'text-red-500'
      },
      {
        id: 7,
        type: 'deployment',
        title: 'Staging Deployment',
        description: 'Deployed latest features to staging environment',
        team: 'Team B',
        user: 'Y.A.G. Bandara',
        timestamp: '2025-01-13T13:00:00',
        status: 'completed',
        icon: <CheckCircle size={16} />,
        color: 'text-green-500'
      },
      {
        id: 8,
        type: 'testing',
        title: 'QA Testing Completed',
        description: 'Completed regression testing for release v2.1',
        team: 'Team A',
        user: 'S.M. Asma',
        timestamp: '2025-01-12T17:45:00',
        status: 'completed',
        icon: <CheckCircle size={16} />,
        color: 'text-green-500'
      },
      {
        id: 9,
        type: 'planning',
        title: 'Project Roadmap Discussion',
        description: 'Discussed Q2 2025 project roadmap and priorities',
        team: 'Team C',
        user: 'Narada Bandara',
        timestamp: '2025-01-12T10:00:00',
        status: 'completed',
        icon: <Calendar size={16} />,
        color: 'text-blue-500'
      }
    ];
    setActivities(mockActivities);
  }, []);

  // Filter activities based on current team
  useEffect(() => {
    if (currentTeam === 'All Teams') {
      setFilteredActivities(activities);
    } else {
      const filtered = activities.filter(activity => activity.team === currentTeam);
      setFilteredActivities(filtered);
    }
  }, [activities, currentTeam]);

  const handleBack = () => {
    navigate(-1);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'pending':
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
      case 'project_update': return 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300';
      case 'meeting': return 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-300';
      case 'code_review': return 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-300';
      case 'discussion': return 'bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300';
      case 'documentation': return 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-300';
      case 'issue': return 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-300';
      case 'deployment': return 'bg-teal-50 text-teal-700 dark:bg-teal-900/20 dark:text-teal-300';
      case 'testing': return 'bg-cyan-50 text-cyan-700 dark:bg-cyan-900/20 dark:text-cyan-300';
      case 'planning': return 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-300';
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
      'project_update': 'Project Update',
      'meeting': 'Meeting',
      'code_review': 'Code Review',
      'discussion': 'Discussion',
      'documentation': 'Documentation',
      'issue': 'Issue',
      'deployment': 'Deployment',
      'testing': 'Testing',
      'planning': 'Planning'
    };
    return labels[type] || type;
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

        {/* Activities Count */}
        <div className="mb-6">
          <p className="text-gray-600 dark:text-gray-400">
            Showing {filteredActivities.length} recent activit{filteredActivities.length !== 1 ? 'ies' : 'y'}
          </p>
        </div>

        {/* Activities Timeline */}
        <div className="space-y-4">
          {filteredActivities.map((activity, index) => (
            <div 
              key={activity.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  {/* Activity Icon */}
                  <div className={`p-2 rounded-full ${activity.color.replace('text', 'bg')} bg-opacity-20`}>
                    {activity.icon}
                  </div>
                  
                  {/* Activity Content */}
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                        {activity.title}
                      </h3>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(activity.status)}`}>
                        <span className="capitalize">{activity.status.replace('-', ' ')}</span>
                      </span>
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${getTeamBadgeColor(activity.team)}`}>
                        {activity.team}
                      </span>
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${getActivityTypeColor(activity.type)}`}>
                        {getActivityTypeLabel(activity.type)}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-300 mb-3">
                      {activity.description}
                    </p>
                    
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                      <User size={14} className="mr-1" />
                      <span className="mr-4">{activity.user}</span>
                      <Calendar size={14} className="mr-1" />
                      <span>{formatDate(activity.timestamp)}</span>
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

        {/* Empty State */}
        {filteredActivities.length === 0 && (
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