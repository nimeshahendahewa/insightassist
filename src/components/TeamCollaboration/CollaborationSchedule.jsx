import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Clock, Users, Plus, MoreVertical } from 'lucide-react';

const CollaborationSchedule = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [schedules, setSchedules] = useState([]);
  const [filteredSchedules, setFilteredSchedules] = useState([]);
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
    // Mock data for collaboration schedules
    const mockSchedules = [
      {
        id: 1,
        title: 'Weekly Team Sync',
        team: 'Team A',
        day: 'Monday',
        time: '09:30 - 10:30',
        frequency: 'weekly',
        participants: ['WS Perera', 'Michael Chen', 'Emma Wilson'],
        purpose: 'Weekly team synchronization and priority alignment',
        status: 'active'
      },
      {
        id: 2,
        title: 'Design Review Session',
        team: 'Team A',
        day: 'Wednesday',
        time: '14:00 - 15:30',
        frequency: 'weekly',
        participants: ['Michael Chen', 'Emma Wilson'],
        purpose: 'Review and discuss design implementations',
        status: 'active'
      },
      {
        id: 3,
        title: 'Code Collaboration',
        team: 'Team B',
        day: 'Tuesday',
        time: '13:00 - 16:00',
        frequency: 'weekly',
        participants: ['S.S Bandara', 'Y.A.G. Bandara'],
        purpose: 'Pair programming and code review sessions',
        status: 'active'
      },
      {
        id: 4,
        title: 'Sprint Retrospective',
        team: 'Team B',
        day: 'Friday',
        time: '15:00 - 16:30',
        frequency: 'bi-weekly',
        participants: ['S.S Bandara', 'Y.S.Gamage', 'Y.A.G. Bandara'],
        purpose: 'Sprint retrospective and improvement planning',
        status: 'active'
      },
      {
        id: 5,
        title: 'UI/UX Workshop',
        team: 'Team C',
        day: 'Thursday',
        time: '10:00 - 12:00',
        frequency: 'monthly',
        participants: ['Narada Bandara'],
        purpose: 'UI/UX design workshop and best practices sharing',
        status: 'active'
      },
      {
        id: 6,
        title: 'Knowledge Sharing',
        team: 'Team A',
        day: 'Friday',
        time: '11:00 - 12:00',
        frequency: 'monthly',
        participants: ['All Team Members'],
        purpose: 'Knowledge sharing session on new technologies',
        status: 'inactive'
      }
    ];
    setSchedules(mockSchedules);
  }, []);

  // Filter schedules based on current team
  useEffect(() => {
    if (currentTeam === 'All Teams') {
      setFilteredSchedules(schedules);
    } else {
      const filtered = schedules.filter(schedule => schedule.team === currentTeam);
      setFilteredSchedules(filtered);
    }
  }, [schedules, currentTeam]);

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

  const getFrequencyColor = (frequency) => {
    switch (frequency) {
      case 'weekly': return 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-300';
      case 'bi-weekly': return 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300';
      case 'monthly': return 'bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300';
      default: return 'bg-gray-50 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getStatusColor = (status) => {
    return status === 'active' 
      ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
      : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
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
            <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Plus size={16} className="mr-2" />
              Add Schedule
            </button>
          </div>
        </div>

        {/* Schedules Count */}
        <div className="mb-6">
          <p className="text-gray-600 dark:text-gray-400">
            {filteredSchedules.length} collaboration schedule{filteredSchedules.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Schedules Grid */}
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
                        {schedule.status.charAt(0).toUpperCase() + schedule.status.slice(1)}
                      </span>
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${getTeamBadgeColor(schedule.team)}`}>
                        {schedule.team}
                      </span>
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${getFrequencyColor(schedule.frequency)}`}>
                        {schedule.frequency}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                      {schedule.title}
                    </h3>
                  </div>
                  <button className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                    <MoreVertical size={16} className="text-gray-500 dark:text-gray-400" />
                  </button>
                </div>

                {/* Schedule Purpose */}
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                  {schedule.purpose}
                </p>

                {/* Schedule Details */}
                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <Clock size={16} className="mr-3 text-gray-500" />
                    <span className="font-medium">{schedule.day}</span>
                    <span className="mx-2">•</span>
                    <span>{schedule.time}</span>
                  </div>
                  
                  <div className="flex items-start text-sm text-gray-600 dark:text-gray-400">
                    <Users size={16} className="mr-3 text-gray-500 mt-0.5" />
                    <div>
                      <span className="font-medium">Participants:</span>
                      <div className="mt-1">
                        {schedule.participants.map((participant, index) => (
                          <span key={index} className="block text-xs text-gray-500 dark:text-gray-400">
                            • {participant}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <button className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition-colors text-xs font-medium">
                    Edit Schedule
                  </button>
                  <button className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-2 px-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-xs font-medium">
                    {schedule.status === 'active' ? 'Deactivate' : 'Activate'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredSchedules.length === 0 && (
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
            <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Create First Schedule
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CollaborationSchedule;