import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Folder, Calendar, Users, Target, AlertCircle, CheckCircle, Clock, } from 'lucide-react';
import teamCollaborationService from '../../services/teamCollaborationService';
import { Plus } from 'lucide-react';

const ActiveProjects = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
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
    fetchProjects();
  }, []);

  // Filter projects based on current team
  useEffect(() => {
    if (currentTeam === 'All Teams') {
      setFilteredProjects(projects);
    } else {
      const filtered = projects.filter(project => project.team.name === currentTeam);
      setFilteredProjects(filtered);
    }
  }, [projects, currentTeam]);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const projectsData = await teamCollaborationService.getProjects();
      setProjects(projectsData);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'COMPLETED':
        return <CheckCircle size={16} className="text-green-500" />;
      case 'IN_PROGRESS':
        return <Clock size={16} className="text-blue-500" />;
      case 'DELAYED':
        return <AlertCircle size={16} className="text-red-500" />;
      default:
        return <Clock size={16} className="text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'COMPLETED':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'IN_PROGRESS':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      case 'DELAYED':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getTeamBadgeColor = (teamName) => {
    switch (teamName) {
      case 'Team A': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      case 'Team B': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'Team C': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300';
      case 'Team D': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300';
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

  const getStatusText = (status) => {
    const statusMap = {
      'PLANNED': 'planned',
      'IN_PROGRESS': 'in progress',
      'COMPLETED': 'completed',
      'DELAYED': 'delayed'
    };
    return statusMap[status] || status.toLowerCase();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading projects...</p>
        </div>
      </div>
    );
  }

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
          <div className="flex items-center space-x-3">
          <div className={`px-4 py-2 rounded-full ${getTeamBadgeColor(currentTeam)} font-medium`}>
            <div className="flex items-center">
              <Folder size={16} className="mr-2" />
              {currentTeam}
            </div>
           </div> 
            <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Plus size={16} className="mr-2" />
              Record Actions
            </button>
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
                        <span className="ml-1 capitalize">{getStatusText(project.status)}</span>
                      </span>
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${getTeamBadgeColor(project.team.name)}`}>
                        {project.team.name}
                      </span>
                    </div>
                  </div>
                  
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
                        project.status === 'COMPLETED' 
                          ? 'bg-green-500' 
                          : project.status === 'DELAYED'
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