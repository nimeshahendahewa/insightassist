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
  User,
  Upload,
  X
} from 'lucide-react';
import reportService from '../../services/reportService';
import { useAuth } from '../../contexts/AuthContext';

const Reports = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [selectedReportType, setSelectedReportType] = useState(null);

  // Upload form state
  const [uploadForm, setUploadForm] = useState({
    name: '',
    description: '',
    type: 'PERFORMANCE',
    file: null
  });

  useEffect(() => {
    fetchReports();
  }, []);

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

  const fetchReports = async () => {
    try {
      const reportsData = await reportService.getAllReports();
      setReports(reportsData);
    } catch (error) {
      console.error('Error fetching reports:', error);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  const handleUploadReport = async (e) => {
    e.preventDefault();
    if (!uploadForm.file || !uploadForm.name || !uploadForm.description) {
      alert('Please fill all fields and select a file');
      return;
    }

    setUploadLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', uploadForm.file);
      formData.append('name', uploadForm.name);
      formData.append('description', uploadForm.description);
      formData.append('type', uploadForm.type);
      formData.append('createdBy', user?.name || 'Unknown User');

      await reportService.uploadReport(formData);
      
      // Reset form and refresh reports
      setUploadForm({
        name: '',
        description: '',
        type: 'PERFORMANCE',
        file: null
      });
      setShowUploadForm(false);
      fetchReports();
      
      alert('Report uploaded successfully!');
    } catch (error) {
      console.error('Error uploading report:', error);
      alert('Error uploading report. Please try again.');
    } finally {
      setUploadLoading(false);
    }
  };

  const handleViewReport = async (reportId) => {
    try {
      const blob = await reportService.viewReport(reportId);
      const url = window.URL.createObjectURL(blob);
      window.open(url, '_blank');
    } catch (error) {
      console.error('Error viewing report:', error);
      alert('Error viewing report. Please try again.');
    }
  };

  const handleDownloadReport = async (reportId, reportName) => {
    try {
      const blob = await reportService.downloadReport(reportId);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = reportName.replace(/\s+/g, '_') + '.pdf';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Error downloading report:', error);
      alert('Error downloading report. Please try again.');
    }
  };

  const handleCardClick = (reportType) => {
    navigate(`/dashboard/reports/${reportType.toLowerCase()}`);
  };

  const getReportTypeColor = (type) => {
    switch (type) {
      case 'PERFORMANCE': return 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300';
      case 'FINANCIAL': return 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-300';
      case 'TEAM': return 'bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300';
      case 'PROJECT': return 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-300';
      case 'DESIGN': return 'bg-pink-50 text-pink-700 dark:bg-pink-900/20 dark:text-pink-300';
      case 'SECURITY': return 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-300';
      case 'PLANNING': return 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-300';
      default: return 'bg-gray-50 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getReportIcon = (type) => {
    switch (type) {
      case 'PERFORMANCE': return <TrendingUp size={20} />;
      case 'FINANCIAL': return <BarChart3 size={20} />;
      case 'TEAM': return <Users size={20} />;
      case 'PROJECT': return <FileText size={20} />;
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

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const reportTypes = [
    {
      id: 1,
      title: 'Performance Reports',
      description: 'Analytics & Insights on Your Performance Data ',
      type: 'PERFORMANCE',
      icon: <TrendingUp size={32} className="text-blue-600 dark:text-blue-400" />,
      color: 'bg-blue-100 dark:bg-blue-900/30'
    },
    {
      id: 2,
      title: 'Financial Reports',
      description: 'Analytics & Insights on Your Financial Data',
      type: 'FINANCIAL',
      icon: <BarChart3 size={32} className="text-green-600 dark:text-green-400" />,
      color: 'bg-green-100 dark:bg-green-900/30'
    },
    {
      id: 3,
      title: 'Team Reports',
      description: 'Analytics & Insights on Your Team Data',
      type: 'TEAM',
      icon: <Users size={32} className="text-purple-600 dark:text-purple-400" />,
      color: 'bg-purple-100 dark:bg-purple-900/30'
    }
  ];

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
                Upload, view and manage all your reports
              </p>
            </div>
          </div>
          
          <button 
            onClick={() => setShowUploadForm(true)}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={18} className="mr-2" />
            Report Generate 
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
              onClick={() => handleCardClick(type.type)}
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
             
            </div>
          ))}
        </div>
          

      </div>
    </div>
  );
};

export default Reports;