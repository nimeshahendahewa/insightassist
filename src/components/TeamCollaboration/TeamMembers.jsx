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
          name: 'Sarah Johnson',
          role: 'Frontend Developer',
          email: 'sarah@example.com',
          phone: '+1 (555) 123-4567',
          location: 'New York, USA',
          status: 'active',
          projects: 4,
          photo: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
        },
        {
          id: 2,
          name: 'Michael Chen',
          role: 'UX Designer',
          email: 'michael@example.com',
          phone: '+1 (555) 234-5678',
          location: 'San Francisco, USA',
          status: 'active',
          projects: 2,
          photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
        },
        {
          id: 3,
          name: 'Emma Wilson',
          role: 'Backend Developer',
          email: 'emma@example.com',
          phone: '+1 (555) 345-6789',
          location: 'London, UK',
          status: 'active',
          projects: 3,
          photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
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
          <button 
            onClick={() => navigate('/dashboard/team')}
            className="flex items-center text-blue-600 hover:text-blue-800 mr-4"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Team Collaboration
          </button>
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
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center text-gray-600">
                  <Mail size={16} className="mr-2" />
                  <span className="text-sm">{member.email}</span>
                </div>
                
                <div className="flex items-center text-gray-600">
                  <Phone size={16} className="mr-2" />
                  <span className="text-sm">{member.phone}</span>
                </div>
                
                <div className="flex items-center text-gray-600">
                  <MapPin size={16} className="mr-2" />
                  <span className="text-sm">{member.location}</span>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between">
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                  {member.projects} projects
                </span>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                  {member.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamMembers;