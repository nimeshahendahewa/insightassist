import React from 'react'
import { BellIcon, TrashIcon, CheckCircleIcon } from 'lucide-react'
import { useNotifications } from '../../contexts/NotificationsContext'

const Notifications = () => {
  const { 
    notifications, 
    markAllAsRead, 
    clearAll,
  } = useNotifications()

  const todayNotifications = notifications.filter(n => n.date === 'today')
  const yesterdayNotifications = notifications.filter(n => n.date === 'yesterday')
  const olderNotifications = notifications.filter(n => !['today', 'yesterday'].includes(n.date))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Notifications
        </h1>
        <div className="flex space-x-2">
          <button 
            onClick={markAllAsRead}
            className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-md text-sm flex items-center transition-colors duration-200"
          >
            <CheckCircleIcon size={16} className="mr-2" />
            Mark all as read
          </button>
          <button 
            onClick={clearAll}
            className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-md text-sm flex items-center transition-colors duration-200"
          >
            <TrashIcon size={16} className="mr-2" />
            Clear all
          </button>
        </div>
      </div>

      {/* Notifications list */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        {/* Today's Notifications */}
        {todayNotifications.length > 0 && (
          <>
            <div className="p-4 bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-medium text-gray-900 dark:text-white">
                Today
              </h2>
            </div>
            <NotificationSection notifications={todayNotifications} />
          </>
        )}

        {/* Yesterday's Notifications */}
        {yesterdayNotifications.length > 0 && (
          <>
            <div className="p-4 bg-gray-50 dark:bg-gray-900/50 border-t border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-medium text-gray-900 dark:text-white">
                Yesterday
              </h2>
            </div>
            <NotificationSection notifications={yesterdayNotifications} />
          </>
        )}

        {/* Older Notifications */}
        {olderNotifications.length > 0 && (
          <>
            <div className="p-4 bg-gray-50 dark:bg-gray-900/50 border-t border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-medium text-gray-900 dark:text-white">
                Older
              </h2>
            </div>
            <NotificationSection notifications={olderNotifications} />
          </>
        )}

        {notifications.length === 0 && (
          <div className="p-8 text-center">
            <BellIcon size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No notifications
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              You're all caught up! New notifications will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

// Helper component for notification sections
const NotificationSection = ({ notifications }) => {
  const { markAsRead, deleteNotification } = useNotifications()

  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-700">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 ${
            notification.unread ? 'bg-blue-50 dark:bg-blue-900/10' : ''
          }`}
        >
          <div className="flex items-start">
            <div
              className={`flex-shrink-0 rounded-full p-2 ${
                notification.important 
                  ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                  : notification.unread 
                  ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
              }`}
            >
              <BellIcon size={16} />
            </div>
            <div className="ml-3 flex-1">
              <div className="flex items-center justify-between">
                <p
                  className={`text-sm font-medium ${
                    notification.unread 
                      ? 'text-gray-900 dark:text-white' 
                      : 'text-gray-700 dark:text-gray-300'
                  }`}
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
                {notification.unread && (
                  <button 
                    onClick={() => markAsRead(notification.id)}
                    className="text-xs text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 font-medium"
                  >
                    Mark as read
                  </button>
                )}
                <button 
                  onClick={() => deleteNotification(notification.id)}
                  className="text-xs text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Notifications