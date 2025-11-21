import React, { useState } from 'react'
import {

  UsersIcon,
  ClockIcon,
  ArrowUpIcon,
} from 'lucide-react'

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('Last 7 days')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
        Analytics Dashboard
        </h1>
        <div className="flex space-x-2">
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm"
          >
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>This month</option>
            <option>This quarter</option>
          </select>
          
        </div>
      </div>

      {/* Key Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-rows-2 md:grid-cols-4 gap-6">
        {/* Total Projects */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700 md:col-span-2">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Total Active Projects
            </p>
            <span className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-xs font-medium px-2.5 py-0.5 rounded-full flex items-center">
              <ArrowUpIcon className="h-3 w-3 mr-1" />
              15%
            </span>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
            24
          </p>
          <div className="mt-4 h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
            <div
              className="bg-blue-600 h-2 rounded-full"
              style={{ width: '85%' }}
            ></div>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            18 projects completed this period
          </p>
        </div>

        {/* Team Productivity */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Team Productivity
            </p>
            <span className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-xs font-medium px-2.5 py-0.5 rounded-full flex items-center">
              <ArrowUpIcon className="h-3 w-3 mr-1" />
              8%
            </span>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
            87%
          </p>
          <div className="mt-4 h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
            <div
              className="bg-purple-600 h-2 rounded-full"
              style={{ width: '87%' }}
            ></div>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            +5% from last period
          </p>
        </div>

        {/* Task Completion Rate */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Task Completion
            </p>
            <span className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-xs font-medium px-2.5 py-0.5 rounded-full flex items-center">
              <ArrowUpIcon className="h-3 w-3 mr-1" />
              12%
            </span>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
            94%
          </p>
          <div className="mt-4 h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
            <div
              className="bg-green-600 h-2 rounded-full"
              style={{ width: '94%' }}
            ></div>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            342/364 tasks completed
          </p>
        </div>

        {/* Team Members Active */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Active Team Members
            </p>
            <UsersIcon className="h-5 w-5 text-blue-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
            18
          </p>
          <div className="mt-4 h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
            <div
              className="bg-amber-500 h-2 rounded-full"
              style={{ width: '90%' }}
            ></div>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            2 members on leave
          </p>
        </div>

        {/* Upcoming Deadlines */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Upcoming Deadlines
            </p>
            <ClockIcon className="h-5 w-5 text-red-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
            7
          </p>
          <div className="mt-4 h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
            <div
              className="bg-red-500 h-2 rounded-full"
              style={{ width: '35%' }}
            ></div>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            Within next 7 days
          </p>
        </div>
      </div>

     
      
      {/* Team Performance & Project Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Performing Teams */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Top Performing Teams
          </h2>
          <div className="space-y-4">
            {[
              {
                team: 'Development Team',
                completion: '96%',
                tasks: 145,
                percentage: 96,
              },
              {
                team: 'Design Team',
                completion: '92%',
                tasks: 89,
                percentage: 92,
              },
              {
                team: 'Marketing Team',
                completion: '88%',
                tasks: 67,
                percentage: 88,
              },
              {
                team: 'Research Team',
                completion: '85%',
                tasks: 42,
                percentage: 85,
              },
              {
                team: 'QA Team',
                completion: '83%',
                tasks: 56,
                percentage: 83,
              },
            ].map((item, index) => (
              <div key={index} className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mr-3">
                  <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                    {index + 1}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {item.team}
                    </span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.completion}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{
                        width: `${item.percentage}%`,
                      }}
                    ></div>
                  </div>
                  <div className="flex justify-between mt-1">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {item.tasks} tasks
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {item.percentage}% efficiency
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Project Status Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Project Status Overview
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead>
                <tr>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Project
                  </th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Progress
                  </th>
                  <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Deadline
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {[
                  {
                    project: 'Mobile App Redesign',
                    progress: '85%',
                    deadline: 'Dec 15, 2024',
                    status: 'on-track',
                  },
                  {
                    project: 'API Integration',
                    progress: '92%',
                    deadline: 'Dec 10, 2024',
                    status: 'ahead',
                  },
                  {
                    project: 'Dashboard Analytics',
                    progress: '78%',
                    deadline: 'Dec 20, 2024',
                    status: 'on-track',
                  },
                  {
                    project: 'Database Migration',
                    progress: '65%',
                    deadline: 'Dec 18, 2024',
                    status: 'at-risk',
                  },
                  {
                    project: 'Security Audit',
                    progress: '45%',
                    deadline: 'Dec 12, 2024',
                    status: 'delayed',
                  },
                ].map((item, index) => (
                  <tr key={index}>
                    <td className="px-3 py-3 text-sm font-medium text-gray-900 dark:text-white">
                      {item.project}
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center">
                        <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mr-2">
                          <div
                            className={`h-2 rounded-full ${
                              item.status === 'ahead'
                                ? 'bg-green-500'
                                : item.status === 'on-track'
                                ? 'bg-blue-500'
                                : item.status === 'at-risk'
                                ? 'bg-yellow-500'
                                : 'bg-red-500'
                            }`}
                            style={{ width: item.progress }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                          {item.progress}
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full ${
                          item.status === 'ahead'
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
                            : item.status === 'on-track'
                            ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'
                            : item.status === 'at-risk'
                            ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300'
                            : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
                        }`}
                      >
                        {item.deadline}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

     
      
    </div>
  )
}

export default Analytics