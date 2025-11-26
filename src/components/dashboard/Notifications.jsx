import React from 'react'
import { BellIcon, TrashIcon } from 'lucide-react'
const Notifications = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Notifications
        </h1>
        <div className="flex space-x-2">
          <button className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-md text-sm flex items-center transition-colors duration-200">
            <TrashIcon size={16} className="mr-2" />
            Clear all
          </button>
        </div>
      </div>
      {/* Notifications list */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-4 bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white">
            Today
          </h2>
        </div>
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {[
            {
              title: 'New report available',
              description:
                'The Q3 performance report is now available for your review.',
              time: '2 hours ago',
              unread: true,
              important: true,
              icon: 'report',
            },
            {
              title: 'Meeting scheduled',
              description: 'Team meeting scheduled for tomorrow at 10:00 AM.',
              time: '4 hours ago',
              unread: true,
              important: false,
              icon: 'calendar',
            },
            {
              title: 'Task assigned to you',
              description:
                'You have been assigned to complete the API documentation.',
              time: '6 hours ago',
              unread: false,
              important: false,
              icon: 'task',
            },
          ].map((notification, index) => (
            <div
              key={index}
              className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 ${notification.unread ? 'bg-blue-50 dark:bg-blue-900/10' : ''}`}
            >
              <div className="flex items-start">
                <div
                  className={`flex-shrink-0 rounded-full p-2 ${notification.important ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' : notification.unread ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'}`}
                >
                  <BellIcon size={16} />
                </div>
                <div className="ml-3 flex-1">
                  <div className="flex items-center justify-between">
                    <p
                      className={`text-sm font-medium ${notification.unread ? 'text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}
                    >
                      {notification.title}
                    </p>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {notification.time}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {notification.description}
                  </p>
                  <div className="mt-2 flex space-x-2">
                    <button className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium">
                      View
                    </button>
                    <button className="text-xs text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 font-medium">
                      Mark as read
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 bg-gray-50 dark:bg-gray-900/50 border-t border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-medium text-gray-900 dark:text-white">
            Yesterday
          </h2>
        </div>
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {[
            {
              title: 'System update completed',
              description: 'The system has been updated to version 2.4.0.',
              time: 'Yesterday at 11:30 PM',
              unread: false,
              important: false,
              icon: 'system',
            },
            {
              title: 'New team member added',
              description: 'Emily Davis has joined the Marketing team.',
              time: 'Yesterday at 3:45 PM',
              unread: false,
              important: false,
              icon: 'user',
            },
          ].map((notification, index) => (
            <div
              key={index}
              className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50"
            >
              <div className="flex items-start">
                <div className="flex-shrink-0 rounded-full p-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400">
                  <BellIcon size={16} />
                </div>
                <div className="ml-3 flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {notification.title}
                    </p>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {notification.time}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {notification.description}
                  </p>
                  <div className="mt-2 flex space-x-2">
                    <button className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium">
                      View
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
export default Notifications