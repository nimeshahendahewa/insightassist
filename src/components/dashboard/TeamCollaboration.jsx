import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Folder, Activity, Calendar, Target, MessageCircle } from 'lucide-react';


const TeamCollaboration = () => {
  const navigate = useNavigate();
  const [teamCount, setTeamCount] = useState(0);
  const [projectsCount, setProjectsCount] = useState(0);
  const [activitiesCount, setActivitiesCount] = useState(0);
  const [meetingsCount, setMeetingsCount] = useState(0);
  const [deadlinesCount, setDeadlinesCount] = useState(0);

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
      textColor: 'text-blue-800'
    },
    {
      id: 2,
      title: 'Active Projects',
      description: 'Track progress of ongoing projects',
      icon: <Folder size={32} className="text-green-600" />,
     
      path: 'active-projects',
      color: 'bg-green-100',
      textColor: 'text-green-800'
    },
    {
      id: 3,
      title: 'Recent Team Activities',
      description: 'See latest activities from your team',
      icon: <Activity size={32} className="text-purple-600" />,
      
      path: 'team-activities',
      color: 'bg-purple-100',
      textColor: 'text-purple-800'
    },
    {
      id: 4,
      title: 'Upcoming Meetings',
      description: 'Schedule and view upcoming meetings',
      icon: <Calendar size={32} className="text-orange-600" />,
      
      path: 'upcoming-meetings',
      color: 'bg-orange-100',
      textColor: 'text-orange-800'
    },
    {
      id: 5,
      title: 'Collaboration Schedule',
      description: 'Plan your team collaboration time',
      icon: <MessageCircle size={32} className="text-indigo-600" />,
      
      path: 'collaboration-schedule',
      color: 'bg-indigo-100',
      textColor: 'text-indigo-800'
    },
    {
      id: 6,
      title: 'Deadlines',
      description: 'Track important project deadlines',
      icon: <Target size={32} className="text-red-600" />,
      
      path: 'deadlines',
      color: 'bg-red-100',
      textColor: 'text-red-800'
    }
  ];

  const handleCardClick = (path) => {
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Team Collaboration</h1>
        <p className="text-gray-600 mb-8">Manage your team, projects, and activities in one place</p>
        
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