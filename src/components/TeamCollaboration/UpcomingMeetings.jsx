import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Users, MapPin, Video, MoreVertical } from 'lucide-react';
import teamCollaborationService from '../../services/teamCollaborationService';

const UpcomingMeetings = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [meetings, setMeetings] = useState([]);
  const [filteredMeetings, setFilteredMeetings] = useState([]);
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
    fetchMeetings();
  }, []);

  // Filter meetings based on current team
  useEffect(() => {
    if (currentTeam === 'All Teams') {
      setFilteredMeetings(meetings);
    } else {
      const filtered = meetings.filter(meeting => meeting.team.name === currentTeam);
      setFilteredMeetings(filtered);
    }
  }, [meetings, currentTeam]);

  const fetchMeetings = async () => {
    try {
      setLoading(true);
      const meetingsData = await teamCollaborationService.getMeetings();
      setMeetings(meetingsData);
    } catch (error) {
      console.error('Error fetching meetings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  const getTeamBadgeColor = (teamName) => {
    switch (teamName) {
      case 'Team A': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      case 'Team B': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'Team C': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getMeetingTypeColor = (type) => {
    switch (type) {
      case 'PLANNING': return 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300';
      case 'REVIEW': return 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-300';
      case 'TECHNICAL': return 'bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300';
      case 'DEMO': return 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-300';
      case 'KICKOFF': return 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-300';
      case 'RETROSPECTIVE': return 'bg-teal-50 text-teal-700 dark:bg-teal-900/20 dark:text-teal-300';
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

  const formatTime = (timeString) => {
    return new Date(`1970-01-01T${timeString}`).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const isMeetingToday = (dateString) => {
    const today = new Date().toDateString();
    const meetingDate = new Date(dateString).toDateString();
    return today === meetingDate;
  };

  const getMeetingTypeLabel = (type) => {
    const labels = {
      'PLANNING': 'Planning',
      'REVIEW': 'Review',
      'TECHNICAL': 'Technical',
      'DEMO': 'Demo',
      'KICKOFF': 'Kickoff',
      'RETROSPECTIVE': 'Retrospective'
    };
    return labels[type] || type.toLowerCase();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading meetings...</p>
        </div>
      </div>
    );
  }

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
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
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
                      {isMeetingToday(meeting.meetingDate) && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300">
                          Today
                        </span>
                      )}
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${getTeamBadgeColor(meeting.team.name)}`}>
                        {meeting.team.name}
                      </span>
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${getMeetingTypeColor(meeting.type)}`}>
                        {getMeetingTypeLabel(meeting.type)}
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
                    <span>{formatDate(meeting.meetingDate)}</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <Clock size={16} className="mr-3 text-gray-500" />
                    <span>{formatTime(meeting.meetingTime)} • {meeting.duration}</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    {meeting.location.includes('Zoom') || meeting.location.includes('Meet') || meeting.location.includes('Google') ? (
                      <Video size={16} className="mr-3 text-gray-500" />
                    ) : (
                      <MapPin size={16} className="mr-3 text-gray-500" />
                    )}
                    <span>{meeting.location}</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <Users size={16} className="mr-3 text-gray-500" />
                    <span>{meeting.participantsCount} participants</span>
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