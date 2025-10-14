import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Calendar, AlertTriangle, CheckCircle, Clock, MoreVertical } from 'lucide-react';

const Deadlines = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [deadlines, setDeadlines] = useState([]);
  const [filteredDeadlines, setFilteredDeadlines] = useState([]);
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
    // Mock data for deadlines
    const mockDeadlines = [
      {
        id: 1,
        title: 'E-commerce Platform - Phase 1 Delivery',
        team: 'Team A',
        project: 'E-commerce Platform Redesign',
        dueDate: '2025-01-25',
        priority: 'high',
        status: 'pending',
        progress: 75,
        assignedTo: ['WS Perera', 'Michael Chen'],
        description: 'Complete user authentication and payment gateway integration'
      },
      {
        id: 2,
        title: 'Mobile App - Beta Release',
        team: 'Team A',
        project: 'Mobile App Development',
        dueDate: '2025-02-15',
        priority: 'high',
        status: 'pending',
        progress: 45,
        assignedTo: ['Emma Wilson'],
        description: 'Release beta version for internal testing'
      },
      {
        id: 3,
        title: 'Analytics Dashboard - Final Testing',
        team: 'Team B',
        project: 'Data Analytics Dashboard',
        dueDate: '2025-01-28',
        priority: 'medium',
        status: 'pending',
        progress: 90,
        assignedTo: ['S.S Bandara'],
        description: 'Complete final testing and bug fixes'
      },
      {
        id: 4,
        title: 'API Documentation',
        team: 'Team B',
        project: 'API Integration Project',
        dueDate: '2025-02-10',
        priority: 'medium',
        status: 'pending',
        progress: 30,
        assignedTo: ['Y.A.G. Bandara'],
        description: 'Complete API documentation for payment integration'
      },
      {
        id: 5,
        title: 'Cloud Migration - Phase 2',
        team: 'Team C',
        project: 'Cloud Migration',
        dueDate: '2025-01-20',
        priority: 'high',
        status: 'completed',
        progress: 100,
        assignedTo: ['Narada Bandara'],
        description: 'Complete database migration to cloud'
      },
      {
        id: 6,
        title: 'Security Audit Report',
        team: 'Team C',
        project: 'Security Enhancement',
        dueDate: '2025-01-31',
        priority: 'low',
        status: 'pending',
        progress: 25,
        assignedTo: ['Narada Bandara'],
        description: 'Submit security audit findings and recommendations'
      }
    ];
    setDeadlines(mockDeadlines);
  }, []);

  // Filter deadlines based on current team
  useEffect(() => {
    if (currentTeam === 'All Teams') {
      setFilteredDeadlines(deadlines);
    } else {
      const filtered = deadlines.filter(deadline => deadline.team === currentTeam);
      setFilteredDeadlines(filtered);
    }
  }, [deadlines, currentTeam]);

  const handleBack = () => {
    navigate(-1);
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
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getStatusColor = (status) => {
    return status === 'completed' 
      ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
      : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
  };

  const getDaysRemaining = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const isOverdue = (dueDate) => {
    return getDaysRemaining(dueDate) < 0;
  };

  const isUrgent = (dueDate) => {
    const daysRemaining = getDaysRemaining(dueDate);
    return daysRemaining >= 0 && daysRemaining <= 3;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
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
                  : `Project deadlines for ${currentTeam}`
                }
              </p>
            </div>
          </div>
          
          {/* Team Badge */}
          <div className={`px-4 py-2 rounded-full ${getTeamBadgeColor(currentTeam)} font-medium`}>
            <div className="flex items-center">
              <Calendar size={16} className="mr-2" />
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredDeadlines.map(deadline => {
            const daysRemaining = getDaysRemaining(deadline.dueDate);
            const overdue = isOverdue(deadline.dueDate);
            const urgent = isUrgent(deadline.dueDate);

            return (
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
                          {deadline.status === 'completed' ? (
                            <CheckCircle size={12} className="mr-1" />
                          ) : (
                            <Clock size={12} className="mr-1" />
                          )}
                          <span className="capitalize">{deadline.status}</span>
                        </span>
                        <span className={`inline-block px-2 py-1 text-xs rounded-full ${getTeamBadgeColor(deadline.team)}`}>
                          {deadline.team}
                        </span>
                        <span className={`inline-block px-2 py-1 text-xs rounded-full ${getPriorityColor(deadline.priority)}`}>
                          {deadline.priority} priority
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                        {deadline.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">
                        Project: {deadline.project}
                      </p>
                    </div>
                    <button className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                      <MoreVertical size={16} className="text-gray-500 dark:text-gray-400" />
                    </button>
                  </div>

                  {/* Deadline Description */}
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                    {deadline.description}
                  </p>

                  {/* Progress Bar */}
                  {deadline.status !== 'completed' && (
                    <div className="mb-4">
                      <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
                        <span>Progress</span>
                        <span>{deadline.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-300 ${
                            deadline.progress === 100 
                              ? 'bg-green-500' 
                              : 'bg-blue-500'
                          }`}
                          style={{ width: `${deadline.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  {/* Deadline Details */}
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-gray-600 dark:text-gray-400">
                        <Calendar size={16} className="mr-3 text-gray-500" />
                        <span>Due {formatDate(deadline.dueDate)}</span>
                      </div>
                      <div className={`flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        overdue 
                          ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                          : urgent
                          ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                          : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                      }`}>
                        {overdue ? (
                          <>
                            <AlertTriangle size={12} className="mr-1" />
                            Overdue by {Math.abs(daysRemaining)} days
                          </>
                        ) : urgent ? (
                          <>
                            <AlertTriangle size={12} className="mr-1" />
                            {daysRemaining} days left
                          </>
                        ) : (
                          <>
                            <CheckCircle size={12} className="mr-1" />
                            {daysRemaining} days left
                          </>
                        )}
                      </div>
                    </div>
                    
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      <span className="font-medium">Assigned to:</span>
                      <div className="mt-1">
                        {deadline.assignedTo.map((person, index) => (
                          <span key={index} className="block text-xs text-gray-500 dark:text-gray-400">
                            • {person}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                    {deadline.status !== 'completed' && (
                      <>
                        <button className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition-colors text-xs font-medium">
                          Update Progress
                        </button>
                        <button className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-2 px-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-xs font-medium">
                          Request Extension
                        </button>
                      </>
                    )}
                    {deadline.status === 'completed' && (
                      <button className="flex-1 bg-green-600 text-white py-2 px-3 rounded-lg hover:bg-green-700 transition-colors text-xs font-medium">
                        Mark Incomplete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredDeadlines.length === 0 && (
          <div className="text-center py-12">
            <Calendar size={64} className="mx-auto text-gray-400 dark:text-gray-600 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
              No deadlines
            </h3>
            <p className="text-gray-500 dark:text-gray-500">
              {currentTeam === 'All Teams' 
                ? 'There are no deadlines set.' 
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