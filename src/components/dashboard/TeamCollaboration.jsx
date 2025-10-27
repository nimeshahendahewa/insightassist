// src/components/TeamCollaboration/TeamCollaboration.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Folder, Activity, Calendar, Target, MessageCircle, Filter, X } from 'lucide-react';
import { teamCollaborationAPI } from '../../services/api';

const TeamCollaboration = () => {
  const navigate = useNavigate();
  const [teamCount, setTeamCount] = useState(0);
  const [projectsCount, setProjectsCount] = useState(0);
  const [activitiesCount, setActivitiesCount] = useState(0);
  const [meetingsCount, setMeetingsCount] = useState(0);
  const [deadlinesCount, setDeadlinesCount] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [teamFilter, setTeamFilter] = useState('All Teams');
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTeams();
    fetchDashboardStats('All Teams');
  }, []);

  const fetchTeams = async () => {
    try {
      const response = await teamCollaborationAPI.getTeams();
      
      // Debug: Log the response to see the actual structure
      console.log('Teams API Response:', response);
      console.log('Response data:', response.data);
      
      // Handle different response structures
      let teamsData = [];
      
      if (Array.isArray(response.data)) {
        // If response.data is directly an array
        teamsData = response.data;
      } else if (response.data && Array.isArray(response.data.teams)) {
        // If response.data has a teams property that is an array
        teamsData = response.data.teams;
      } else if (response.data && Array.isArray(response.data.data)) {
        // If response.data has a data property that is an array
        teamsData = response.data.data;
      } else if (response.data && typeof response.data === 'object') {
        // If response.data is an object, convert it to array
        teamsData = Object.values(response.data);
      } else {
        // Fallback to default teams if no data found
        teamsData = [];
      }
      
      // Extract team names from the data
      const teamNames = teamsData.map(team => 
        typeof team === 'string' ? team : (team.name || 'Unknown Team')
      );
      
      setTeams(['All Teams', ...teamNames]);
    } catch (error) {
      console.error('Error fetching teams:', error);
      // Fallback to default teams
      setTeams(['All Teams', 'Team A', 'Team B', 'Team C']);
    }
  };

  const fetchDashboardStats = async (team) => {
    try {
      setLoading(true);
      const response = await teamCollaborationAPI.getDashboardStats(team);
      
      // Debug: Log the stats response
      console.log('Dashboard Stats Response:', response);
      
      let stats = {};
      
      if (response.data && typeof response.data === 'object') {
        stats = response.data;
      } else {
        // Fallback if response structure is unexpected
        stats = {
          teamCount: 0,
          projectsCount: 0,
          activitiesCount: 0,
          meetingsCount: 0,
          deadlinesCount: 0
        };
      }
      
      setTeamCount(stats.teamCount || 0);
      setProjectsCount(stats.projectsCount || 0);
      setActivitiesCount(stats.activitiesCount || 0);
      setMeetingsCount(stats.meetingsCount || 0);
      setDeadlinesCount(stats.deadlinesCount || 0);
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      // Fallback to default values
      setTeamCount(0);
      setProjectsCount(0);
      setActivitiesCount(0);
      setMeetingsCount(0);
      setDeadlinesCount(0);
    } finally {
      setLoading(false);
    }
  };

  // Rest of the component remains the same...
  const updateTeamData = async (team) => {
    setTeamFilter(team);
    await fetchDashboardStats(team);
  };

  const getCards = (currentTeam) => {
    const basePath = currentTeam === 'All Teams' ? '/dashboard' : `/dashboard/teams/${currentTeam.toLowerCase().replace(' ', '-')}`;
    
    return [
      {
        id: 1,
        title: 'Team Members',
        description: `View and manage ${currentTeam === 'All Teams' ? 'all' : currentTeam} team members`,
        count: teamCount,
        icon: <Users size={32} className="text-blue-600 dark:text-blue-400" />,
        path: `${basePath}/team-members`,
        color: 'bg-blue-100 dark:bg-blue-900/30',
      },
      {
        id: 2,
        title: 'Active Projects',
        description: `Track progress of ${currentTeam === 'All Teams' ? 'all' : currentTeam} projects`,
        count: projectsCount,
        icon: <Folder size={32} className="text-green-600 dark:text-green-400" />,
        path: `${basePath}/active-projects`,
        color: 'bg-green-100 dark:bg-green-900/30',
      },
      {
        id: 3,
        title: 'Recent Team Activities',
        description: `See latest activities in ${currentTeam === 'All Teams' ? 'teams' : currentTeam}`,
        count: activitiesCount,
        icon: <Activity size={32} className="text-purple-600 dark:text-purple-400" />,
        path: `${basePath}/team-activities`,
        color: 'bg-purple-100 dark:bg-purple-900/30',
      },
      {
        id: 4,
        title: 'Upcoming Meetings',
        description: `Schedule and view ${currentTeam === 'All Teams' ? 'all' : currentTeam} upcoming meetings`,
        count: meetingsCount,
        icon: <Calendar size={32} className="text-orange-600 dark:text-orange-400" />,
        path: `${basePath}/upcoming-meetings`,
        color: 'bg-orange-100 dark:bg-orange-900/30',
      },
      {
        id: 5,
        title: 'Collaboration Schedule',
        description: `Plan ${currentTeam === 'All Teams' ? 'team' : currentTeam} collaboration time`,
        count: '-',
        icon: <MessageCircle size={32} className="text-indigo-600 dark:text-indigo-400" />,
        path: `${basePath}/collaboration-schedule`,
        color: 'bg-indigo-100 dark:bg-indigo-900/30',
      },
      {
        id: 6,
        title: 'Deadlines',
        description: `Track ${currentTeam === 'All Teams' ? 'important' : currentTeam} project deadlines`,
        count: deadlinesCount,
        icon: <Target size={32} className="text-red-600 dark:text-red-400" />,
        path: `${basePath}/deadlines`,
        color: 'bg-red-100 dark:bg-red-900/30',
      }
    ];
  };

  const handleCardClick = (path, cardId) => {
    const teamParam = teamFilter === 'All Teams' ? '' : `?team=${encodeURIComponent(teamFilter)}`;
    navigate(`${path}${teamParam}`);
  };

  const handleTeamFilterChange = async (team) => {
    await updateTeamData(team);
    setShowFilters(false);
  };

  const getPageTitle = () => {
    if (teamFilter === 'All Teams') {
      return 'Team Collaboration';
    }
    return `${teamFilter} Collaboration`;
  };

  const getPageDescription = () => {
    if (teamFilter === 'All Teams') {
      return 'Manage All teams';
    }
    return `Manage ${teamFilter} `;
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
              <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Filter Teams</h2>
              <button 
                onClick={() => setShowFilters(false)}
                className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <X size={20} className="text-gray-500 dark:text-gray-400" />
              </button>
            </div>
            
            {/* Team Filter */}
            <div className="mb-6">
              <h3 className="text-md font-medium text-gray-700 dark:text-gray-300 mb-3">Select Team</h3>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {teams.map(team => (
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
              Filter Teams
            </button>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        )}

        {/* Cards Grid */}
        {!loading && (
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
                <div className="text-2xl font-bold text-gray-800 dark:text-white">
                  {card.count}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TeamCollaboration;