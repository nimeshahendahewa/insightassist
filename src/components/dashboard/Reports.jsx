import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, Download, Plus, Trash2 } from 'lucide-react';
import reportService from '../../services/reportService';
import { useAuth } from '../../contexts/AuthContext';

const Reports = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [selectedType, setSelectedType] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [uploadData, setUploadData] = useState({
    name: '',
    description: '',
    type: 'PERFORMANCE',
    file: null
  });

  const reportTypes = [
    {
      id: 1,
      title: 'Performance Reports',
      description: 'Analytics across teams',
      type: 'PERFORMANCE',
      icon: <FileText size={32} className="text-blue-600" />,
      color: 'bg-blue-100',
      badgeColor: 'bg-blue-100 text-blue-800'
    },
    {
      id: 2,
      title: 'Financial Reports',
      description: 'Budget, expense and revenue analysis',
      type: 'FINANCIAL',
      icon: <FileText size={32} className="text-green-600" />,
      color: 'bg-green-100',
      badgeColor: 'bg-green-100 text-green-800'
    },
    {
      id: 3,
      title: 'Team Reports',
      description: 'Productivity, collaboration and resource utilization',
      type: 'TEAM',
      icon: <FileText size={32} className="text-purple-600" />,
      color: 'bg-purple-100',
      badgeColor: 'bg-purple-100 text-purple-800'
    },
    {
    id: 4,
      title: 'Leave Reports',
      description: 'Employee leave ',
      type: 'LEAVE',
      icon: <FileText size={32} className="text-orange-600" />,
      color: 'bg-orange-100',
      badgeColor: 'bg-orange-100 text-orange-800'

    }

  ];

  useEffect(() => {
    if (selectedType) {
      fetchReports();
    }
  }, [selectedType]);

  const fetchReports = async () => {
    try {
      setLoading(true);
      const reportsData = await reportService.getReportsByType(selectedType);
      setReports(reportsData);
    } catch (error) {
      console.error('Error fetching reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBackToTypes = () => {
    setSelectedType(null);
    setReports([]);
  };

  const handleTypeSelect = (type) => {
    setSelectedType(type);
  };

  const handleDownloadReport = async (reportId, fileName) => {
    try {
      const response = await reportService.downloadReport(reportId);
      const blob = new Blob([response.data]);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading report:', error);
      alert('Error downloading report. Please try again.');
    }
  };

  const handleDeleteReport = async (reportId) => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      try {
        await reportService.deleteReport(reportId);
        fetchReports();
      } catch (error) {
        console.error('Error deleting report:', error);
        alert('Error deleting report. Please try again.');
      }
    }
  };

  const handleOpenUploadModal = () => {
    setUploadData({
      name: '',
      description: '',
      type: 'PERFORMANCE',
      file: null
    });
    setUploadModalOpen(true);
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (!uploadData.file) {
      alert('Please select a file to upload.');
      return;
    }

    if (!user) {
      alert('Please log in to upload reports.');
      return;
    }

    try {
      const formData = new FormData();
      formData.append('file', uploadData.file);
      formData.append('name', uploadData.name);
      formData.append('description', uploadData.description);
      formData.append('type', uploadData.type);
      formData.append('createdBy', user.name);

      await reportService.uploadReport(formData);
      setUploadModalOpen(false);
      setUploadData({ 
        name: '', 
        description: '', 
        type: 'PERFORMANCE', 
        file: null 
      });
      
      // If we're on a specific report type page, refresh the reports
      if (selectedType) {
        fetchReports();
      }
    } catch (error) {
      console.error('Error uploading report:', error);
      alert('Error uploading report. Please try again.');
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadData({
        ...uploadData,
        file: file
      });
    }
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getCurrentTypeData = () => {
    return reportTypes.find(type => type.type === selectedType);
  };

  const resetUploadForm = () => {
    setUploadData({
      name: '',
      description: '',
      type: 'PERFORMANCE',
      file: null
    });
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading reports...</p>
        </div>
      </div>
    );
  }

  // Report Details View (when a type is selected)
  if (selectedType) {
    const currentType = getCurrentTypeData();
    
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header for Report Details */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <button 
                onClick={handleBackToTypes}
                className="flex items-center mr-4 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft size={20} className="mr-2" />
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">
                  {currentType?.title}
                </h1>
                <p className="text-gray-600 mt-1">
                  {currentType?.description}
                </p>
              </div>
            </div>
          </div>

          {/* Reports Table */}
          <div className="bg-white rounded-xl shadow-md">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">
                    All {currentType?.title}
                  </h2>
                  <p className="text-gray-600 mt-1">
                    {reports.length} report{reports.length !== 1 ? 's' : ''} available
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${currentType?.badgeColor}`}>
                    {selectedType.charAt(0) + selectedType.slice(1).toLowerCase()}
                  </span>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Report Details
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      File Info
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Created
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {reports.map(report => (
                    <tr key={report.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {report.name}
                          </div>
                          <div className="text-sm text-gray-500 mt-1">
                            {report.description}
                          </div>
                          <div className="text-xs text-gray-400 mt-1">
                            By {report.createdBy}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">
                          {report.fileName}
                        </div>
                        <div className="text-sm text-gray-500">
                          {formatFileSize(report.fileSize)}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {formatDate(report.createdAt)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button 
                            onClick={() => handleDownloadReport(report.id, report.fileName)}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                            title="Download Report"
                          >
                            <Download size={18} />
                          </button>
                          <button 
                            onClick={() => handleDeleteReport(report.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete Report"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Empty State */}
            {reports.length === 0 && (
              <div className="text-center py-12">
                <FileText size={64} className="mx-auto text-gray-400 mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">
                  No reports found
                </h3>
                <p className="text-gray-500">
                  No {selectedType.toLowerCase()} reports available.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Main Report Generation Page (when no type is selected)
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Report Generation
            </h1>
            <p className="text-gray-600 mt-2">
              Select a report type to view, manage, and upload reports
            </p>
          </div>
          
          <button 
            onClick={handleOpenUploadModal}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={18} className="mr-2" />
            Upload New Report
          </button>
        </div>

        {/* Report Type Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reportTypes.map(type => (
            <div 
              key={type.id}
              className="bg-white rounded-xl shadow-md p-8 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-2 border border-gray-200"
              onClick={() => handleTypeSelect(type.type)}
            >
              <div className={`rounded-full p-4 mb-6 ${type.color} inline-flex`}>
                {type.icon}
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                {type.title}
              </h3>
              <p className="text-gray-600 mb-6">
                {type.description}
              </p>
              <div className="text-blue-600 font-medium hover:text-blue-700 transition-colors">
                View Reports
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upload Modal - Now only on the main Report Generation page */}
      {uploadModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h3 className="text-xl font-semibold mb-4">Upload New Report</h3>
            <form onSubmit={handleUploadSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Report Type *
                  </label>
                  <select
                    value={uploadData.type}
                    onChange={(e) => setUploadData({...uploadData, type: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="PERFORMANCE">Performance Report</option>
                    <option value="FINANCIAL">Financial Report</option>
                    <option value="TEAM">Team Report</option>
                    <option value="LEAVE">Leave Report</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Report Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={uploadData.name}
                    onChange={(e) => setUploadData({...uploadData, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter report name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description *
                  </label>
                  <textarea
                    required
                    value={uploadData.description}
                    onChange={(e) => setUploadData({...uploadData, description: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows="3"
                    placeholder="Enter report description"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Select File *
                  </label>
                  <input
                    type="file"
                    required
                    onChange={handleFileChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt"
                  />
                  {uploadData.file && (
                    <p className="text-sm text-green-600 mt-1">
                      Selected: {uploadData.file.name}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setUploadModalOpen(false);
                    resetUploadForm();
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Upload Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;