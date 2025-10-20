import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  FileText, 
  Download, 
  Plus, 
  Search, 
  BarChart3,
  Users,
  TrendingUp,
  MoreVertical,
  Eye,
  Calendar,
  User
} from 'lucide-react';

const Reports = () => {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Mock data for reports
    const mockReports = [
      {
        id: 1,
        name: 'Q1 2025 Performance Review',
        type: 'performance',
        createdBy: 'WS Perera',
        date: '2025-01-15',
        status: 'completed',
        description: 'Quarterly performance metrics and KPI analysis',
        fileSize: '2.4 MB',
        downloads: 15
      },
      {
        id: 2,
        name: 'Monthly Budget Analysis - January',
        type: 'financial',
        createdBy: 'Michael Chen',
        date: '2025-01-10',
        status: 'completed',
        description: 'Monthly budget tracking and expense analysis',
        fileSize: '1.8 MB',
        downloads: 8
      },
      {
        id: 3,
        name: 'Team Productivity Insights',
        type: 'team',
        createdBy: 'S.S Bandara',
        date: '2025-01-08',
        status: 'completed',
        description: 'Team productivity metrics and collaboration analysis',
        fileSize: '3.2 MB',
        downloads: 12
      },
      {
        id: 4,
        name: 'Project Milestone Report - Q4 2024',
        type: 'project',
        createdBy: 'Y.A.G. Bandara',
        date: '2025-01-05',
        status: 'completed',
        description: 'Q4 project milestones and delivery status',
        fileSize: '4.1 MB',
        downloads: 20
      },
      {
        id: 5,
        name: 'UI/UX Design Review Report',
        type: 'design',
        createdBy: 'Narada Bandara',
        date: '2025-01-03',
        status: 'completed',
        description: 'Design system review and user experience analysis',
        fileSize: '2.7 MB',
        downloads: 6
      },
      {
        id: 6,
        name: 'Security Audit Report 2025',
        type: 'security',
        createdBy: 'Narada Bandara',
        date: '2025-01-02',
        status: 'completed',
        description: 'Annual security audit findings and recommendations',
        fileSize: '5.3 MB',
        downloads: 18
      },
      {
        id: 7,
        name: 'Q1 2025 Sprint Planning',
        type: 'planning',
        createdBy: 'Emma Wilson',
        date: '2025-01-18',
        status: 'generating',
        description: 'Upcoming sprint planning and resource allocation',
        fileSize: '1.2 MB',
        downloads: 0
      },
      {
        id: 8,
        name: 'Client Satisfaction Survey Results',
        type: 'performance',
        createdBy: 'Y.S.Gamage',
        date: '2025-01-12',
        status: 'completed',
        description: 'Client feedback analysis and satisfaction metrics',
        fileSize: '2.9 MB',
        downloads: 9
      }
    ];
    setReports(mockReports);
  }, []);

  // Filter reports based on search term
  useEffect(() => {
    let filtered = reports;
    
    if (searchTerm) {
      filtered = filtered.filter(report => 
        report.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.type.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredReports(filtered);
  }, [reports, searchTerm]);

  const handleBack = () => {
    navigate(-1);
  };

  const getReportTypeColor = (type) => {
    switch (type) {
      case 'performance': return 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300';
      case 'financial': return 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-300';
      case 'team': return 'bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300';
      case 'project': return 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-300';
      case 'design': return 'bg-pink-50 text-pink-700 dark:bg-pink-900/20 dark:text-pink-300';
      case 'security': return 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-300';
      case 'planning': return 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-300';
      default: return 'bg-gray-50 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getStatusColor = (status) => {
    return status === 'completed' 
      ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
  };

  const getReportIcon = (type) => {
    switch (type) {
      case 'performance': return <TrendingUp size={20} />;
      case 'financial': return <BarChart3 size={20} />;
      case 'team': return <Users size={20} />;
      case 'project': return <FileText size={20} />;
      default: return <FileText size={20} />;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const reportTypes = [
    {
      id: 1,
      title: 'Performance Reports',
      description: 'Analytics and KPI tracking across teams',
      type: 'performance',
      icon: <TrendingUp size={32} className="text-blue-600 dark:text-blue-400" />,
      color: 'bg-blue-100 dark:bg-blue-900/30'
    },
    {
      id: 2,
      title: 'Financial Reports',
      description: 'Budget, expense tracking and revenue analysis',
      type: 'financial',
      icon: <BarChart3 size={32} className="text-green-600 dark:text-green-400" />,
      color: 'bg-green-100 dark:bg-green-900/30'
    },
    {
      id: 3,
      title: 'Team Reports',
      description: 'Productivity, collaboration and resource utilization',
      type: 'team',
      icon: <Users size={32} className="text-purple-600 dark:text-purple-400" />,
      color: 'bg-purple-100 dark:bg-purple-900/30'
    }
  ];

  const handleGenerateReport = (reportType) => {
    // Navigate to report generation page or open modal
    console.log('Generate report:', reportType);
  };

  const handleViewReport = (reportId) => {
    // Navigate to report view page
    console.log('View report:', reportId);
  };

  const handleDownloadReport = (reportId) => {
    // Handle download logic
    console.log('Download report:', reportId);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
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
                Report Generation
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Generate and manage all your reports
              </p>
            </div>
          </div>
          
          <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Plus size={18} className="mr-2" />
            New Report
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={20} className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search reports..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Report Types Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {reportTypes.map(type => (
            <div 
              key={type.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              onClick={() => handleGenerateReport(type)}
            >
              <div className={`rounded-full p-3 mb-4 ${type.color} inline-flex`}>
                {type.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                {type.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {type.description}
              </p>
              <button className="w-full py-2 px-4 border border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg text-sm font-medium transition-colors">
                Generate Report
              </button>
            </div>
          ))}
        </div>
          
        {/* Recent Reports Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
              Recent Reports
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              {filteredReports.length} report{filteredReports.length !== 1 ? 's' : ''} found
            </p>
          </div>



          

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-900/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Report
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Created By
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {filteredReports.map(report => (
                  <tr key={report.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className={`p-2 rounded-lg ${getReportTypeColor(report.type)} mr-4`}>
                          {getReportIcon(report.type)}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {report.name}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {report.description}
                          </div>
                          <div className="flex items-center mt-1">
                            <span className={`inline-block px-2 py-1 text-xs rounded-full ${getReportTypeColor(report.type)}`}>
                              {report.type.charAt(0).toUpperCase() + report.type.slice(1)}
                            </span>
                            <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">
                              {report.fileSize}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <User size={16} className="text-gray-400 mr-2" />
                        <span className="text-sm text-gray-900 dark:text-white">
                          {report.createdBy}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <Calendar size={16} className="text-gray-400 mr-2" />
                        <span className="text-sm text-gray-900 dark:text-white">
                          {formatDate(report.date)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                        {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button 
                          onClick={() => handleViewReport(report.id)}
                          className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                          title="View Report"
                        >
                          <Eye size={16} />
                        </button>
                        <button 
                          onClick={() => handleDownloadReport(report.id)}
                          className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                          title="Download Report"
                        >
                          <Download size={16} />
                        </button>
                        
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {filteredReports.length === 0 && (
            <div className="text-center py-12">
              <FileText size={64} className="mx-auto text-gray-400 dark:text-gray-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
                No reports found
              </h3>
              <p className="text-gray-500 dark:text-gray-500">
                {searchTerm ? 'No reports match your search criteria.' : 'There are no reports available.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
    

  );
};

export default Reports;