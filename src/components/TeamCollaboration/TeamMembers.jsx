import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, MapPin, Users, Plus } from 'lucide-react';
import teamCollaborationService from '../../services/teamCollaborationService';

const TeamMembers = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [teamMembers, setTeamMembers] = useState([]);
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [currentTeam, setCurrentTeam] = useState('All Teams');
  const [loading, setLoading] = useState(true);
  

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
    fetchTeamMembers();
  }, []);

  // Filter members based on current team
  useEffect(() => {
    if (currentTeam === 'All Teams') {
      setFilteredMembers(teamMembers);
    } else {
      const filtered = teamMembers.filter(member => member.team.name === currentTeam);
      setFilteredMembers(filtered);
    }
  }, [teamMembers, currentTeam]);

  const fetchTeamMembers = async () => {
    try {
      setLoading(true);
      const members = await teamCollaborationService.getTeamMembers();
      setTeamMembers(members);
    } catch (error) {
      console.error('Error fetching team members:', error);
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
      case 'Team D': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getProfileImage = (member) => {
    // Use the profileImage from user object if available
    if (member.user.profileImage) {
      return member.user.profileImage;
    }
    // Fallback to default image
    return 'https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading team members...</p>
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
                Team Members
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                {currentTeam === 'All Teams' 
                  ? 'All team members across all teams' 
                  : `Members of ${currentTeam}`
                }
              </p>
            </div>
          </div>
          
          {/* Team Badge and Actions */}
          <div className="flex items-center space-x-3">

            
            <div className={`px-4 py-2 rounded-full ${getTeamBadgeColor(currentTeam)} font-medium`}>
              <div className="flex items-center">
                <Users size={16} className="mr-2" />
                {currentTeam}
              </div>
            </div>
            
            <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Plus size={16} className="mr-2" />
              Record Actions
            </button>
          </div>
        </div>

      
        
        {/* Team Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMembers.map(member => (
            <div key={member.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <img
                  src={getProfileImage(member)}
                  alt={member.user.name}
                  className="w-16 h-16 rounded-full object-cover mr-4 border-2 border-gray-200 dark:border-gray-600"
                  onError={(e) => {
                    e.target.src = 'https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png';
                  }}
                />
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 dark:text-white">{member.user.name}</h2>
                  <p className="text-gray-600 dark:text-gray-300">{member.role}</p>
                  <span className={`inline-block mt-1 px-2 py-1 text-xs rounded-full ${getTeamBadgeColor(member.team.name)}`}>
                    {member.team.name}
                  </span>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center text-gray-600 dark:text-gray-300">
                  <Mail size={16} className="mr-2" />
                  <span className="text-sm truncate">{member.user.email}</span>
                </div>
                
                <div className="flex items-center text-gray-600 dark:text-gray-300">
                  <Phone size={16} className="mr-2" />
                  <span className="text-sm">{member.user.phone || 'Not provided'}</span>
                </div>
                
                <div className="flex items-center text-gray-600 dark:text-gray-300">
                  <MapPin size={16} className="mr-2" />
                  <span className="text-sm">{member.user.location || 'Not provided'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredMembers.length === 0 && (
          <div className="text-center py-12">
            <Users size={64} className="mx-auto text-gray-400 dark:text-gray-600 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
              No team members found
            </h3>
            <p className="text-gray-500 dark:text-gray-500">
              {currentTeam === 'All Teams' 
                ? 'There are no team members available.' 
                : `No members found in ${currentTeam}.`
              }
            </p>
            
          </div>
        )}
      </div>
    </div>
  );
};

export default TeamMembers;