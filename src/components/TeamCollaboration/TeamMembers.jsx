import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, MapPin } from 'lucide-react';

const TeamMembers = () => {
  const navigate = useNavigate();
  const [teamMembers, setTeamMembers] = useState([]);

  useEffect(() => {
    // Simulate API call to fetch team members
    const fetchTeamMembers = async () => {
      const mockData = [
        {
          id: 1,
          name: 'WS Perera',
          role: 'Frontend Developer',
          Team: 'Team A',
          email: 'wsp@gmail.com.com',
          phone: '0758447777',
          location: 'Colombo 07',
          photo: 'https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png'
        },
        {
          id: 2,
          name: 'Michael Chen',
          role: 'UX Designer',
          Team: 'Team A',
          email: 'mc@gmail.com',
          phone: '0787545555',
          location: 'Colombo',
          photo: 'https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png'
        },
        {
          id: 3,
          name: 'Emma Wilson',
          role: 'Backend Developer',
          Team: 'Team A',
          email: 'ew@gmail.com',
          phone: '0774583333',
          location: 'Colombo 01',
          photo: 'https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png'
        },
         {
          id: 4,
          name: 'S.S Bandara',
          role: 'Backend Developer',
          Team: 'Team B',
          email: 'ss@gmail.com',
          phone: '0774230102',
          location: 'Kandy',
          photo: 'https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png'
        },

        {
          id: 5,
          name: 'Y.S.Gamage',
          role: 'UI Designer',
          Team: 'Team B',
          email: 'ys@gmail.com',
          phone: '0774230102',
          location: 'Galle',
          photo: 'https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png'
        },

        {
          id: 6,
          name: 'Narada Bandara',
          role: 'UI Designer',
          Team: 'Team C',
          email: 'nb@gmail.com',
          phone: '0754238882',
          location: 'Colombo',
          photo: 'https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png'
        },

        {
          id: 7,
          name: 'Y.A.G. Bandara',
          role: 'Backend Developer',
          Team: 'Team B',
          email: 'ys@gmail.com',
          phone: '0774230102',
          location: 'Galle',
          photo: 'https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png'
        },

        {
          id: 8,
          name: 'K.K.G.Sumathipala',
          role: 'Business Analyst',
          Team: 'Team A',
          email: 'kkg@gmail.com',
          phone: '0714530102',
          location: 'Matale',
          photo: 'https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png'
        },

        {
          id: 9,
          name: 'S.M. Asma',
          role: 'QA Engineer',
          Team: 'Team A',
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

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center mb-6">

          {/*}
          <button 
            onClick={() => navigate('/dashboard/team')}
            className="flex items-center text-blue-600 hover:text-blue-800 mr-4"
          >
            <ArrowLeft size={15} className="mr-2" />
            Back 
          </button>
          */}

          <h1 className="text-3xl font-bold text-gray-800">Team Members</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamMembers.map(member => (
            <div key={member.id} className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center mb-4">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">{member.name}</h2>
                  <p className="text-gray-600">{member.role}</p>
                  {member.Team && <p className="text-gray-600">Team: {member.Team}</p>}
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center text-gray-600">
                  <Mail size={16} className="mr-2" />
                  <span className="text-sm">{member.email}</span>
                </div>
                
                <div className="flex items-center text-gray-600">
                  <Phone size={10} className="mr-2" />
                  <span className="text-sm">{member.phone}</span>
                </div>
                
                <div className="flex items-center text-gray-600">
                  <MapPin size={16} className="mr-2" />
                  <span className="text-sm">{member.location}</span>
                </div>
              </div>
              
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamMembers;