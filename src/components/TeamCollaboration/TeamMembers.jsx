import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, MapPin, Users } from 'lucide-react';

const TeamMembers = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [teamMembers, setTeamMembers] = useState([]);
  const [filteredMembers, setFilteredMembers] = useState([]);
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
    // Simulate API call to fetch team members
    const fetchTeamMembers = async () => {
      const mockData = [
        {
          id: 1,
          name: 'WS Perera',
          role: 'Frontend Developer',
          team: 'Team A',
          email: 'wsp@gmail.com',
          phone: '0758447777',
          location: 'Colombo 07',
          photo: 'https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png'
        },
        {
          id: 2,
          name: 'Michael Chen',
          role: 'UX Designer',
          team: 'Team A',
          email: 'mc@gmail.com',
          phone: '0787545555',
          location: 'Colombo',
          photo: 'https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png'
        },
        {
          id: 3,
          name: 'Emma Wilson',
          role: 'Backend Developer',
          team: 'Team A',
          email: 'ew@gmail.com',
          phone: '0774583333',
          location: 'Colombo 01',
          photo: 'https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png'
        },
        {
          id: 4,
          name: 'S.S Bandara',
          role: 'Backend Developer',
          team: 'Team B',
          email: 'ss@gmail.com',
          phone: '0774230102',
          location: 'Kandy',
          photo: 'https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png'
        },
        {
          id: 5,
          name: 'Y.S.Gamage',
          role: 'UI Designer',
          team: 'Team B',
          email: 'ys@gmail.com',
          phone: '0774230102',
          location: 'Galle',
          photo: 'https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png'
        },
        {
          id: 6,
          name: 'Narada Bandara',
          role: 'UI Designer',
          team: 'Team C',
          email: 'nb@gmail.com',
          phone: '0754238882',
          location: 'Colombo',
          photo: 'https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png'
        },
        {
          id: 7,
          name: 'Y.A.G. Bandara',
          role: 'Backend Developer',
          team: 'Team B',
          email: 'yag@gmail.com',
          phone: '0774230102',
          location: 'Galle',
          photo: 'https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png'
        },
        {
          id: 8,
          name: 'K.K.G.Sumathipala',
          role: 'Business Analyst',
          team: 'Team A',
          email: 'kkg@gmail.com',
          phone: '0714530102',
          location: 'Matale',
          photo: 'https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png'
        },
        {
          id: 9,
          name: 'S.M. Asma',
          role: 'QA Engineer',
          team: 'Team A',
          email: 'sm@gmail.com',
          phone: '0775550102',
          location: 'Ampara',
          photo: 'https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png'
        }
      ];
      setTeamMembers(mockData);
    };

    fetchTeamMembers();
  }, []);

  // Filter members based on current team
  useEffect(() => {
    if (currentTeam === 'All Teams') {
      setFilteredMembers(teamMembers);
    } else {
      const filtered = teamMembers.filter(member => member.team === currentTeam);
      setFilteredMembers(filtered);
    }
  }, [teamMembers, currentTeam]);

  const handleBack = () => {
    navigate(-1); // Go back to previous page
  };

  const getTeamBadgeColor = (team) => {
    switch (team) {
      case 'Team A': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      case 'Team B': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'Team C': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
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
          
          {/* Team Badge */}
          <div className={`px-4 py-2 rounded-full ${getTeamBadgeColor(currentTeam)} font-medium`}>
            <div className="flex items-center">
              <Users size={16} className="mr-2" />
              {currentTeam}
            </div>
          </div>
        </div>

        {/* Members Count */}
        <div className="mb-6">
          <p className="text-gray-600 dark:text-gray-400">
            Showing {filteredMembers.length} member{filteredMembers.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMembers.map(member => (
            <div key={member.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 dark:text-white">{member.name}</h2>
                  <p className="text-gray-600 dark:text-gray-300">{member.role}</p>
                  <span className={`inline-block mt-1 px-2 py-1 text-xs rounded-full ${getTeamBadgeColor(member.team)}`}>
                    {member.team}
                  </span>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center text-gray-600 dark:text-gray-300">
                  <Mail size={16} className="mr-2" />
                  <span className="text-sm truncate">{member.email}</span>
                </div>
                
                <div className="flex items-center text-gray-600 dark:text-gray-300">
                  <Phone size={16} className="mr-2" />
                  <span className="text-sm">{member.phone}</span>
                </div>
                
                <div className="flex items-center text-gray-600 dark:text-gray-300">
                  <MapPin size={16} className="mr-2" />
                  <span className="text-sm">{member.location}</span>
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