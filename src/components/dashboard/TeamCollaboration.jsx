import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Users } from 'lucide-react'

const TeamMemberCard = ({ member }) => (
  <div className="bg-white rounded-lg shadow-md p-4 flex items-center mb-4">
    <img
      src={member.photo}
      alt={member.name}
      className="w-16 h-16 rounded-full object-cover mr-4"
    />
    <div>
      <h3 className="text-lg font-bold">{member.name}</h3>
      <p className="text-gray-600">{member.role}</p>
      <p className="text-gray-500 text-sm">{member.email}</p>
    </div>
  </div>
)


const TeamCollaboration = () => {
  const navigate = useNavigate()
  const [team, setTeam] = useState([])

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
      path: '/team-members',
      color: 'bg-blue-100',
      textColor: 'text-blue-800'
    },
    {
      id: 2,
      title: 'Active Projects',
      description: 'Track progress of ongoing projects',
      icon: <Folder size={32} className="text-green-600" />,
     
      path: '/active-projects',
      color: 'bg-green-100',
      textColor: 'text-green-800'
    },
    {
      id: 3,
      title: 'Recent Team Activities',
      description: 'See latest activities from your team',
      icon: <Activity size={32} className="text-purple-600" />,
      
      path: '/team-activities',
      color: 'bg-purple-100',
      textColor: 'text-purple-800'
    },
    {
      id: 4,
      title: 'Upcoming Meetings',
      description: 'Schedule and view upcoming meetings',
      icon: <Calendar size={32} className="text-orange-600" />,
      
      path: '/upcoming-meetings',
      color: 'bg-orange-100',
      textColor: 'text-orange-800'
    },
    {
      id: 5,
      title: 'Collaboration Schedule',
      description: 'Plan your team collaboration time',
      icon: <MessageCircle size={32} className="text-indigo-600" />,
      
      path: '/collaboration-schedule',
      color: 'bg-indigo-100',
      textColor: 'text-indigo-800'
    },
    {
      id: 6,
      title: 'Deadlines',
      description: 'Track important project deadlines',
      icon: <Target size={32} className="text-red-600" />,
      
      path: '/deadlines',
      color: 'bg-red-100',
      textColor: 'text-red-800'
    }
  ];

  const handleCardClick = (path) => {
    navigate(path);
  };

  return (
    <div className="p-6">
      {/* Top Section with Icon and Description */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-xl shadow-lg p-8 flex flex-col items-center relative">
        <div className="bg-white p-4 rounded-full shadow-md mb-4">
          <Users size={50} className="text-blue-600" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Team Collaboration</h2>
        <p className="text-center max-w-xl text-sm">
          At our company, we believe in the power of teamwork. Our collaboration tools and
          practices help us connect, share, and innovate together to achieve remarkable results.
        </p>

        {/* Buttons - stacked vertically on left */}
        <div className="flex flex-col gap-4 absolute -bottom-40 left-8">
          <button
            className="w-400 h-16 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg shadow-md hover:opacity-90 flex items-center justify-center text-sm font-semibold"
            onClick={() => navigate('/dashboard/team/our-team')}
          >
            Our Team
          </button>
          <button
            className="w-400 h-16 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg shadow-md hover:opacity-90 flex items-center justify-center text-sm font-semibold text-center"
            onClick={() => navigate('/dashboard/team/tools')}
          >
            Tools and Techniques
          </button>
        </div>
      </div>

      {/* Push content down to avoid overlap */}
      <div className="mt-24">
        {team.map(member => (
          <TeamMemberCard key={member.id} member={member} />
        ))}
      </div>
    </div>
  )
}

export default TeamCollaboration
