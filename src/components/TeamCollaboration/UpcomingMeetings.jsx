import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Users, MapPin, Video, MoreVertical } from 'lucide-react';

const UpcomingMeetings = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [meetings, setMeetings] = useState([]);
  const [filteredMeetings, setFilteredMeetings] = useState([]);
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
    // Mock data for meetings
    const mockMeetings = [
      {
        id: 1,
        title: 'Sprint Planning - Q1 2025',
        team: 'Team A',
        date: '2025-01-20',
        time: '10:00',
        duration: '60 mins',
        type: 'planning',
        participants: 5,
        location: 'Conference Room A',
        description: 'Quarterly sprint planning session for Q1 2025 projects',
        status: 'scheduled'
      },
      {
        id: 2,
        title: 'UI/UX Design Review',
        team: 'Team A',
        date: '2025-01-18',
        time: '14:30',
        duration: '45 mins',
        type: 'review',
        participants: 4,
        location: 'Zoom Meeting',
        description: 'Review of new UI designs for mobile app',
        status: 'scheduled'
      },
      {
        id: 3,
        title: 'Backend Architecture Discussion',
        team: 'Team B',
        date: '2025-01-19',
        time: '11:00',
        duration: '90 mins',
        type: 'technical',
        participants: 3,
        location: 'Conference Room B',
        description: 'Discussion about microservices architecture implementation',
        status: 'scheduled'
      },
      {
        id: 4,
        title: 'Client Demo - E-commerce Platform',
        team: 'Team A',
        date: '2025-01-22',
        time: '15:00',
        duration: '120 mins',
        type: 'demo',
        participants: 6,
        location: 'Client Office',
        description: 'Demo of new e-commerce features to client stakeholders',
        status: 'scheduled'
      },
      {
        id: 5,
        title: 'Code Review Session',
        team: 'Team B',
        date: '2025-01-17',
        time: '16:00',
        duration: '60 mins',
        type: 'review',
        participants: 3,
        location: 'Google Meet',
        description: 'Weekly code review for recent pull requests',
        status: 'scheduled'
      },
      {
        id: 6,
        title: 'Project Kickoff - Security Enhancement',
        team: 'Team C',
        date: '2025-01-21',
        time: '09:30',
        duration: '90 mins',
        type: 'kickoff',
        participants: 4,
        location: 'Conference Room C',
        description: 'Kickoff meeting for new security enhancement project',
        status: 'scheduled'
      }
    ];
    setMeetings(mockMeetings);
  }, []);

  // Filter meetings based on current team
  useEffect(() => {
    if (currentTeam === 'All Teams') {
      setFilteredMeetings(meetings);
    } else {
      const filtered = meetings.filter(meeting => meeting.team === currentTeam);
      setFilteredMeetings(filtered);
    }
  }, [meetings, currentTeam]);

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

  const getMeetingTypeColor = (type) => {
    switch (type) {
      case 'planning': return 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300';
      case 'review': return 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-300';
      case 'technical': return 'bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300';
      case 'demo': return 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-300';
      case 'kickoff': return 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-300';
      default: return 'bg-gray-50 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const isMeetingToday = (dateString) => {
    const today = new Date().toDateString();
    const meetingDate = new Date(dateString).toDateString();
    return today === meetingDate;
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
                Upcoming Meetings
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                {currentTeam === 'All Teams' 
                  ? 'All upcoming meetings across teams' 
                  : `Upcoming meetings for ${currentTeam}`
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

        {/* Meetings Count */}
        <div className="mb-6">
          <p className="text-gray-600 dark:text-gray-400">
            {filteredMeetings.length} upcoming meeting{filteredMeetings.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Meetings Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredMeetings.map(meeting => (
            <div 
              key={meeting.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                {/* Meeting Header */}
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      {isMeetingToday(meeting.date) && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300">
                          Today
                        </span>
                      )}
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${getTeamBadgeColor(meeting.team)}`}>
                        {meeting.team}
                      </span>
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${getMeetingTypeColor(meeting.type)}`}>
                        {meeting.type.charAt(0).toUpperCase() + meeting.type.slice(1)}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                      {meeting.title}
                    </h3>
                  </div>
                  <button className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                    <MoreVertical size={16} className="text-gray-500 dark:text-gray-400" />
                  </button>
                </div>

                {/* Meeting Description */}
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                  {meeting.description}
                </p>

                {/* Meeting Details */}
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <Calendar size={16} className="mr-3 text-gray-500" />
                    <span>{formatDate(meeting.date)}</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <Clock size={16} className="mr-3 text-gray-500" />
                    <span>{meeting.time} • {meeting.duration}</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    {meeting.location.includes('Zoom') || meeting.location.includes('Meet') ? (
                      <Video size={16} className="mr-3 text-gray-500" />
                    ) : (
                      <MapPin size={16} className="mr-3 text-gray-500" />
                    )}
                    <span>{meeting.location}</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <Users size={16} className="mr-3 text-gray-500" />
                    <span>{meeting.participants} participants</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3 mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                    Join Meeting
                  </button>
                  <button className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-sm font-medium">
                    Reschedule
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredMeetings.length === 0 && (
          <div className="text-center py-12">
            <Calendar size={64} className="mx-auto text-gray-400 dark:text-gray-600 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
              No upcoming meetings
            </h3>
            <p className="text-gray-500 dark:text-gray-500">
              {currentTeam === 'All Teams' 
                ? 'There are no upcoming meetings scheduled.' 
                : `No upcoming meetings found for ${currentTeam}.`
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UpcomingMeetings;