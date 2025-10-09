import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Folder, Calendar, Users, Target, AlertCircle, CheckCircle, Clock, MoreVertical } from 'lucide-react';

const ActiveProjects = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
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
    // Mock data for projects with different statuses
    const mockProjects = [
      {
        id: 1,
        name: 'E-commerce Platform Redesign',
        team: 'Team A',
        description: 'Complete redesign of the main e-commerce platform with modern UI/UX',
        progress: 75,
        deadline: '2024-03-15',
        status: 'completed',
        members: 4,
        tasksCompleted: 20,
        totalTasks: 20,
        priority: 'high'
      },
      {
        id: 2,
        name: 'Mobile App Development',
        team: 'Team A',
        description: 'Development of cross-platform mobile application for customer engagement',
        progress: 45,
        deadline: '2024-04-20',
        status: 'in-progress',
        members: 3,
        tasksCompleted: 9,
        totalTasks: 20,
        priority: 'medium'
      },
      {
        id: 3,
        name: 'Data Analytics Dashboard',
        team: 'Team B',
        description: 'Real-time analytics dashboard for business intelligence',
        progress: 90,
        deadline: '2024-02-28',
        status: 'delayed',
        members: 3,
        tasksCompleted: 18,
        totalTasks: 20,
        priority: 'high'
      },
      {
        id: 4,
        name: 'API Integration Project',
        team: 'Team B',
        description: 'Integration of third-party APIs for payment processing',
        progress: 30,
        deadline: '2024-05-10',
        status: 'in-progress',
        members: 2,
        tasksCompleted: 6,
        totalTasks: 20,
        priority: 'medium'
      },
      {
        id: 5,
        name: 'Cloud Migration',
        team: 'Team C',
        description: 'Migration of on-premise infrastructure to cloud platform',
        progress: 100,
        deadline: '2024-03-30',
        status: 'completed',
        members: 3,
        tasksCompleted: 20,
        totalTasks: 20,
        priority: 'high'
      },
      {
        id: 6,
        name: 'Security Enhancement',
        team: 'Team C',
        description: 'Implementation of enhanced security protocols and measures',
        progress: 25,
        deadline: '2024-06-15',
        status: 'delayed',
        members: 2,
        tasksCompleted: 5,
        totalTasks: 20,
        priority: 'low'
      }
    ];
    setProjects(mockProjects);
  }, []);

  // Filter projects based on current team
  useEffect(() => {
    if (currentTeam === 'All Teams') {
      setFilteredProjects(projects);
    } else {
      const filtered = projects.filter(project => project.team === currentTeam);
      setFilteredProjects(filtered);
    }
  }, [projects, currentTeam]);

  const handleBack = () => {
    navigate(-1);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle size={16} className="text-green-500" />;
      case 'in-progress':
        return <Clock size={16} className="text-blue-500" />;
      case 'delayed':
        return <AlertCircle size={16} className="text-red-500" />;
      default:
        return <Clock size={16} className="text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      case 'delayed':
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

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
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
                Active Projects
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                {currentTeam === 'All Teams' 
                  ? 'All active projects across all teams' 
                  : `Active projects for ${currentTeam}`
                }
              </p>
            </div>
          </div>
          
          {/* Team Badge */}
          <div className={`px-4 py-2 rounded-full ${getTeamBadgeColor(currentTeam)} font-medium`}>
            <div className="flex items-center">
              <Folder size={16} className="mr-2" />
              {currentTeam}
            </div>
          </div>
        </div>

        {/* Projects Count */}
        <div className="mb-6">
          <p className="text-gray-600 dark:text-gray-400">
            Showing {filteredProjects.length} active project{filteredProjects.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredProjects.map(project => (
            <div 
              key={project.id} 
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                {/* Project Header */}
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-1">
                      {project.name}
                    </h3>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                        {getStatusIcon(project.status)}
                        <span className="ml-1 capitalize">{project.status.replace('-', ' ')}</span>
                      </span>
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${getTeamBadgeColor(project.team)}`}>
                        {project.team}
                      </span>
                    </div>
                  </div>
                  <button className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                    <MoreVertical size={16} className="text-gray-500 dark:text-gray-400" />
                  </button>
                </div>

                {/* Project Description */}
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                  {project.description}
                </p>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        project.status === 'completed' 
                          ? 'bg-green-500' 
                          : project.status === 'delayed'
                          ? 'bg-red-500'
                          : 'bg-blue-500'
                      }`}
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Project Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <Users size={14} className="mr-2" />
                    <span>{project.members} members</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <Target size={14} className="mr-2" />
                    <span>{project.tasksCompleted}/{project.totalTasks} tasks</span>
                  </div>
                </div>

                {/* Deadline */}
                <div className="flex items-center pt-4 border-t border-gray-200 dark:border-gray-700">
                  <Calendar size={14} className="text-gray-500 dark:text-gray-400 mr-2" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Due {formatDate(project.deadline)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <Folder size={64} className="mx-auto text-gray-400 dark:text-gray-600 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
              No active projects found
            </h3>
            <p className="text-gray-500 dark:text-gray-500">
              {currentTeam === 'All Teams' 
                ? 'There are no active projects available.' 
                : `No active projects found for ${currentTeam}.`
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActiveProjects;