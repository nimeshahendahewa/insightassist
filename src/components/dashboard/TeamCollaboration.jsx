import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Folder, Activity, Calendar, Target, MessageCircle, Filter, X } from 'lucide-react';

const TeamCollaboration = () => {
  const navigate = useNavigate();
  const [teamCount, setTeamCount] = useState(0);
  const [projectsCount, setProjectsCount] = useState(0);
  const [activitiesCount, setActivitiesCount] = useState(0);
  const [meetingsCount, setMeetingsCount] = useState(0);
  const [deadlinesCount, setDeadlinesCount] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [teamFilter, setTeamFilter] = useState('All Team');
  const [projectFilter, setProjectFilter] = useState('All Projects');
  
  // Mock data for different teams
  const [teamData, setTeamData] = useState({
    'All Team': { 
      
    },
    'Team A': { 
      teamCount: 4,
      projectsCount: 5,
      activitiesCount: 12,
      meetingsCount: 3,
      deadlinesCount: 2
    },
    'Team B': { 
      teamCount: 3,
      projectsCount: 4,
      activitiesCount: 8,
      meetingsCount: 3,
      deadlinesCount: 2
    },
    'Team C': { 
      teamCount: 2,
      projectsCount: 3,
      activitiesCount: 4,
      meetingsCount: 2,
      deadlinesCount: 1
    }
  });

  useEffect(() => {
    // Set initial data for All Team
    updateTeamData('All Team');
  }, []);

  const updateTeamData = (team) => {
    const data = teamData[team];
    setTeamCount(data.teamCount || 0);
    setProjectsCount(data.projectsCount || 0);
    setActivitiesCount(data.activitiesCount || 0);
    setMeetingsCount(data.meetingsCount || 0);
    setDeadlinesCount(data.deadlinesCount || 0);
  };

  // Card data - now with team-specific paths
  const getCards = (currentTeam) => {
    const basePath = currentTeam === 'All Team' ? '/dashboard' : `/dashboard/teams/${currentTeam.toLowerCase().replace(' ', '-')}`;
    
    return [
      {
        id: 1,
        title: 'Team Members',
        description: `View and manage ${currentTeam === 'All Team' ? 'all' : currentTeam} team members`,
        count: teamCount,
        icon: <Users size={32} className="text-blue-600 dark:text-blue-400" />,
        path: `${basePath}/team-members`,
        color: 'bg-blue-100 dark:bg-blue-900/30',
      },
      {
        id: 2,
        title: 'Active Projects',
        description: `Track progress of ${currentTeam === 'All Team' ? 'all' : currentTeam} ongoing projects`,
        count: projectsCount,
        icon: <Folder size={32} className="text-green-600 dark:text-green-400" />,
        path: `${basePath}/active-projects`,
        color: 'bg-green-100 dark:bg-green-900/30',
      },
      {
        id: 3,
        title: 'Recent Team Activities',
        description: `See latest activities from ${currentTeam === 'All Team' ? 'your teams' : currentTeam}`,
        count: activitiesCount,
        icon: <Activity size={32} className="text-purple-600 dark:text-purple-400" />,
        path: `${basePath}/team-activities`,
        color: 'bg-purple-100 dark:bg-purple-900/30',
      },
      {
        id: 4,
        title: 'Upcoming Meetings',
        description: `Schedule and view ${currentTeam === 'All Team' ? 'all' : currentTeam} upcoming meetings`,
        count: meetingsCount,
        icon: <Calendar size={32} className="text-orange-600 dark:text-orange-400" />,
        path: `${basePath}/upcoming-meetings`,
        color: 'bg-orange-100 dark:bg-orange-900/30',
      },
      {
        id: 5,
        title: 'Collaboration Schedule',
        description: `Plan your ${currentTeam === 'All Team' ? 'team' : currentTeam} collaboration time`,
        count: '-',
        icon: <MessageCircle size={32} className="text-indigo-600 dark:text-indigo-400" />,
        path: `${basePath}/collaboration-schedule`,
        color: 'bg-indigo-100 dark:bg-indigo-900/30',
      },
      {
        id: 6,
        title: 'Deadlines',
        description: `Track ${currentTeam === 'All Team' ? 'important' : currentTeam} project deadlines`,
        count: deadlinesCount,
        icon: <Target size={32} className="text-red-600 dark:text-red-400" />,
        path: `${basePath}/deadlines`,
        color: 'bg-red-100 dark:bg-red-900/30',
      }
    ];
  };

  const handleCardClick = (path, cardId) => {
    if (cardId === 1) { // Team Members card
      // Pass team filter as query parameter
      const teamParam = teamFilter === 'All Team' ? '' : `?team=${encodeURIComponent(teamFilter)}`;
      navigate(`${path}${teamParam}`);
    } else {
      navigate(path);
    }
  };

  const handleTeamFilterChange = (team) => {
    setTeamFilter(team);
    updateTeamData(team);
  };

  const handleProjectFilterChange = (project) => {
    setProjectFilter(project);
  };

  const applyFilters = () => {
    console.log(`Applying filters - Team: ${teamFilter}, Project: ${projectFilter}`);
    setShowFilters(false);
  };

  const clearFilters = () => {
    setTeamFilter('All Team');
    setProjectFilter('All Projects');
    updateTeamData('All Team');
  };

  const getPageTitle = () => {
    if (teamFilter === 'All Team') {
      return 'Team Collaboration';
    }
    return `${teamFilter} Collaboration`;
  };

  const getPageDescription = () => {
    if (teamFilter === 'All Team') {
      return 'Manage your team, projects, and activities in one place';
    }
    return `Manage ${teamFilter} projects and activities`;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6 relative">
      {/* Blur overlay when filters are open */}
      {showFilters && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm z-40"
          onClick={() => setShowFilters(false)}
        ></div>
      )}
      
      {/* Filter Panel */}
      {showFilters && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-6 w-full max-w-md mx-4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Filters</h2>
              <button 
                onClick={() => setShowFilters(false)}
                className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <X size={20} className="text-gray-500 dark:text-gray-400" />
              </button>
            </div>
            
            {/* Team Filter */}
            <div className="mb-6">
              <h3 className="text-md font-medium text-gray-700 dark:text-gray-300 mb-3">Team</h3>
              <div className="space-y-2">
                {['All Team', 'Team A', 'Team B', 'Team C'].map(team => (
                  <div key={team} className="flex items-center py-2">
                    <input
                      type="radio"
                      id={`team-${team}`}
                      name="team-filter"
                      checked={teamFilter === team}
                      onChange={() => handleTeamFilterChange(team)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 dark:focus:ring-blue-600 dark:bg-gray-700"
                    />
                    <label htmlFor={`team-${team}`} className="ml-3 text-gray-700 dark:text-gray-300">
                      {team}
                    </label>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200 dark:border-gray-700">
              <button 
                onClick={clearFilters}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Clear All
              </button>
              <button 
                onClick={applyFilters}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
              {getPageTitle()}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {getPageDescription()}
            </p>
          </div>
          
          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            {/* Current Team Badge */}
            <div className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium">
              {teamFilter}
            </div>
            
            <button 
              onClick={() => setShowFilters(true)}
              className="flex items-center px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300"
            >
              <Filter size={18} className="mr-2" />
              Filters
            </button>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {getCards(teamFilter).map(card => (
            <div 
              key={card.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 flex flex-col items-center cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              onClick={() => handleCardClick(card.path, card.id)}
            >
              <div className={`rounded-full p-3 mb-4 ${card.color}`}>
                {card.icon}
              </div>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-2 text-center">{card.title}</h2>
              <p className="text-gray-600 dark:text-gray-400 text-center mb-4">{card.description}</p>
              {/*{card.count !== '-' && (
                <div className="mt-auto">
                  <span className="text-sm font-bold text-gray-800 dark:text-white">{card.count}</span>
                </div>
              )}*/}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamCollaboration;