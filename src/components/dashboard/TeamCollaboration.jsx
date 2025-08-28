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

  useEffect(() => {
    // Simulate fetching data from API
    setTeamCount(8);
    setProjectsCount(5);
    setActivitiesCount(12);
    setMeetingsCount(3);
    setDeadlinesCount(7);
  }, []);

  // Card data
  const cards = [
    {
      id: 1,
      title: 'Team Members',
      description: 'View and manage your team members',
      icon: <Users size={32} className="text-blue-600" />,
      path: '/dashboard/team-members',
      color: 'bg-blue-100',
      
    },
    {
      id: 2,
      title: 'Active Projects',
      description: 'Track progress of ongoing projects',
      icon: <Folder size={32} className="text-green-600" />,
      path: 'active-projects',
      color: 'bg-green-100',
      
    },
    {
      id: 3,
      title: 'Recent Team Activities',
      description: 'See latest activities from your team',
      icon: <Activity size={32} className="text-purple-600" />,
      path: 'team-activities',
      color: 'bg-purple-100',
      
    },
    {
      id: 4,
      title: 'Upcoming Meetings',
      description: 'Schedule and view upcoming meetings',
      icon: <Calendar size={32} className="text-orange-600" />,
      path: 'upcoming-meetings',
      color: 'bg-orange-100',
      
    },
    {
      id: 5,
      title: 'Collaboration Schedule',
      description: 'Plan your team collaboration time',
      icon: <MessageCircle size={32} className="text-indigo-600" />,
      path: 'collaboration-schedule',
      color: 'bg-indigo-100',
      
    },
    {
      id: 6,
      title: 'Deadlines',
      description: 'Track important project deadlines',
      icon: <Target size={32} className="text-red-600" />,
      path: 'deadlines',
      color: 'bg-red-100',
     
    }
  ];

  const handleCardClick = (path) => {
    navigate(path);
  };

  const handleTeamFilterChange = (team) => {
    setTeamFilter(team);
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
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 relative">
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
          <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md mx-4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-800">Filters</h2>
              <button 
                onClick={() => setShowFilters(false)}
                className="p-1 rounded-full hover:bg-gray-100"
              >
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            
            {/* Team Filter */}
            <div className="mb-6">
              <h3 className="text-md font-medium text-gray-700 mb-3">Team</h3>
              <div className="space-y-2">
                {['All Team', 'Team A', 'Team B', 'Team C'].map(team => (
                  <div key={team} className="flex items-center py-2">
                    <input
                      type="radio"
                      id={`team-${team}`}
                      name="team-filter"
                      checked={teamFilter === team}
                      onChange={() => handleTeamFilterChange(team)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                    />
                    <label htmlFor={`team-${team}`} className="ml-3 text-gray-700">
                      {team}
                    </label>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Project Filter */}
            <div className="mb-6">
              <h3 className="text-md font-medium text-gray-700 mb-3">Project</h3>
              <div className="space-y-2">
                {['All Projects', 'In progress', 'Completed', 'Delayed'].map(project => (
                  <div key={project} className="flex items-center py-2">
                    <input
                      type="radio"
                      id={`project-${project}`}
                      name="project-filter"
                      checked={projectFilter === project}
                      onChange={() => handleProjectFilterChange(project)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                    />
                    <label htmlFor={`project-${project}`} className="ml-3 text-gray-700">
                      {project}
                    </label>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
              <button 
                onClick={clearFilters}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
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
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Team Collaboration</h1>
            <p className="text-gray-600">Manage your team, projects, and activities in one place</p>
          </div>
          
          <button 
            onClick={() => setShowFilters(true)}
            className="mt-4 md:mt-0 flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 transition-colors"
          >
            <Filter size={18} className="mr-2" />
            Filters
          </button>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map(card => (
            <div 
              key={card.id}
              className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              onClick={() => handleCardClick(card.path)}
            >
              <div className={`rounded-full p-3 mb-4 ${card.color}`}>
                {card.icon}
              </div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2 text-center">{card.title}</h2>
              <p className="text-gray-600 text-center mb-4">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamCollaboration;