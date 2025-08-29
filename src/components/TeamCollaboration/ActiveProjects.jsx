import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Folder, ArrowLeft, Calendar, Users, Target, BarChart3 } from 'lucide-react';

const ActiveProjects = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // Simulate API call to fetch projects
    const fetchProjects = async () => {
      // In a real app, you would fetch from your API
      const mockData = [
        {
          id: 1,
          name: 'Website Redesign',
          description: 'Complete redesign of company website with modern UI/UX',
          status: 'In Progress',
          progress: 75,
          startDate: '2025-01-15',
          deadline: '2025-12-15',
          teamSize: 5,
          tasksCompleted: 38,
          totalTasks: 50,
          
        },
        {
          id: 2,
          name: 'Mobile App Development',
          description: 'Development of a cross-platform mobile application',
          status: 'In Progress',
          progress: 45,
          startDate: '2025-05-01',
          deadline: '2025-09-28',
          teamSize: 8,
          tasksCompleted: 22,
          totalTasks: 48,
          
        },
        {
          id: 3,
          name: 'Data Migration',
          description: 'Migration of legacy data to new database system',
          status: 'Delayed',
          progress: 30,
          startDate: '2025-04-20',
          deadline: '2025-07-30',
          teamSize: 3,
          tasksCompleted: 15,
          totalTasks: 50,
         
        },
        {
          id: 4,
          name: 'API Integration',
          description: 'Integration of third-party services via API',
          status: 'Completed',
          progress: 100,
          startDate: '2025-01-10',
          deadline: '2025-08-10',
          teamSize: 4,
          tasksCompleted: 40,
          totalTasks: 40,
          
        }
      ];
      setProjects(mockData);
    };

    fetchProjects();
  }, []);

  const getStatusColor = (status) => {
    switch(status) {
      case 'In Progress': return 'bg-blue-100 text-blue-800';
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'Delayed': return 'bg-red-100 text-red-800';
      case 'Planning': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.status === filter);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/*}
        <div className="flex items-center mb-6">
          <button 
            onClick={() => navigate('/team-collaboration')}
            className="flex items-center text-blue-600 hover:text-blue-800 mr-4"
          >
            <ArrowLeft size={20} className="mr-2" />
          </button>
          <h1 className="text-3xl font-bold text-gray-800">Active Projects</h1>
        </div>
        */}

        {/* Filter buttons */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button 
            className={`px-4 py-2 rounded-full ${filter === 'all' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 border'}`}
            onClick={() => setFilter('all')}
          >
            All Projects
          </button>
          <button 
            className={`px-4 py-2 rounded-full ${filter === 'In Progress' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 border'}`}
            onClick={() => setFilter('In Progress')}
          >
            In Progress
          </button>
          <button 
            className={`px-4 py-2 rounded-full ${filter === 'Completed' ? 'bg-green-600 text-white' : 'bg-white text-gray-700 border'}`}
            onClick={() => setFilter('Completed')}
          >
            Completed
          </button>
          <button 
            className={`px-4 py-2 rounded-full ${filter === 'Delayed' ? 'bg-red-600 text-white' : 'bg-white text-gray-700 border'}`}
            onClick={() => setFilter('Delayed')}
          >
            Delayed
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {filteredProjects.map(project => (
            <div key={project.id} className="bg-white rounded-xl shadow-md p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">{project.name}</h2>
                  <p className="text-gray-600">{project.description}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
                  {project.status}
                </span>
              </div>
              
              {/* Progress bar */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-600">Progress</span>
                  <span className="text-sm font-medium text-gray-800">{project.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className={`h-2.5 rounded-full ${
                      project.progress > 70 ? 'bg-green-500' : 
                      project.progress > 40 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div className="flex items-center">
                  <Calendar size={18} className="text-gray-500 mr-2" />
                  <div>
                    <p className="text-sm text-gray-600">Start Date</p>
                    <p className="text-sm font-medium">{project.startDate}</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Target size={18} className="text-gray-500 mr-2" />
                  <div>
                    <p className="text-sm text-gray-600">Deadline</p>
                    <p className="text-sm font-medium">{project.deadline}</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Users size={18} className="text-gray-500 mr-2" />
                  <div>
                    <p className="text-sm text-gray-600">Team Size</p>
                    <p className="text-sm font-medium">{project.teamSize} members</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <BarChart3 size={18} className="text-gray-500 mr-2" />
                  <div>
                    <p className="text-sm text-gray-600">Tasks</p>
                    <p className="text-sm font-medium">{project.tasksCompleted}/{project.totalTasks} completed</p>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ActiveProjects;