import React, { useRef, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNotifications } from '../contexts/NotificationsContext'
import {
  MenuIcon,
  BellIcon,
  UserIcon,
  SearchIcon,
} from 'lucide-react'

const Header = ({ sidebarOpen, setSidebarOpen }) => {
  const { user } = useAuth()
  const { 
    unreadCount, 
    toggleNotifications, 
    isNotificationsOpen,
    closeNotifications 
  } = useNotifications()
  
  const notificationsRef = useRef(null)

  // Close notifications when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        closeNotifications()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [closeNotifications])

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm z-30 transition-colors duration-300">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-md text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 lg:hidden"
            >
              <span className="sr-only">Open sidebar</span>
              <MenuIcon size={24} />
            </button>
           
            <div className="lg:hidden ml-2 text-lg font-semibold text-blue-600 dark:text-blue-400">
              Insight Assist
            </div>
           
            <div className="hidden md:block ml-4 lg:ml-6">
              <div className="relative w-64">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <SearchIcon size={18} className="text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search..."
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md leading-5 bg-white dark:bg-gray-700 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:placeholder-gray-400 dark:focus:placeholder-gray-500 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors duration-200"
                />
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            {/* Notifications Dropdown */}
            <div className="relative" ref={notificationsRef}>
              <button 
                onClick={toggleNotifications}
                className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 relative"
              >
                <BellIcon size={20} />
                {unreadCount > 0 && (
                  <span className="absolute top-0 right-0 block h-2.5 w-2.5 rounded-full bg-red-500 border-2 border-white dark:border-gray-800"></span>
                )}
              </button>

              {/* Notifications Dropdown Panel */}
              {isNotificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50">
                  <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                        Notifications
                      </h3>
                      {unreadCount > 0 && (
                        <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs px-2 py-1 rounded-full">
                          {unreadCount} unread
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="max-h-96 overflow-y-auto">
                    {/* Today's notifications */}
                    <div>
                      <div className="px-4 py-2 bg-gray-50 dark:bg-gray-900/50">
                        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Today
                        </h4>
                      </div>
                      <NotificationList dateFilter="today" />
                    </div>
                    
                    {/* Yesterday's notifications */}
                    <div>
                      <div className="px-4 py-2 bg-gray-50 dark:bg-gray-900/50">
                        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Yesterday
                        </h4>
                      </div>
                      <NotificationList dateFilter="yesterday" />
                    </div>
                  </div>
                  
                  <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                    <button 
                      onClick={() => {
                        // Navigate to full notifications page
                        closeNotifications();
                        // You can add navigation logic here
                      }}
                      className="w-full text-center text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium"
                    >
                      View all notifications
                    </button>
                  </div>
                </div>
              )}
            </div>
            
            {/* User Profile */}
            <div className="relative ml-3">
              <div className="flex items-center">
                <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-full p-1 pr-3">
                  <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white overflow-hidden">
                    {user?.profileImage ? (
                      <img 
                        src={user.profileImage} 
                        alt="Profile" 
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <UserIcon size={18} />
                    )}
                  </div>
                  <div className="ml-2">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-200">
                      {user?.name || 'User'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

// Helper component for notification list
const NotificationList = ({ dateFilter }) => {
  const { notifications, markAsRead, deleteNotification } = useNotifications()
  
  const filteredNotifications = notifications.filter(
    notification => notification.date === dateFilter
  )

  if (filteredNotifications.length === 0) {
    return (
      <div className="p-4 text-center text-sm text-gray-500 dark:text-gray-400">
        No notifications
      </div>
    )
  }

  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-700">
      {filteredNotifications.map((notification) => (
        <div
          key={notification.id}
          className={`p-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 ${
            notification.unread ? 'bg-blue-50 dark:bg-blue-900/10' : ''
          }`}
        >
          <div className="flex items-start">
            <div className={`flex-shrink-0 rounded-full p-2 ${
              notification.important 
                ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                : notification.unread
                ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
            }`}>
              <BellIcon size={14} />
            </div>
            <div className="ml-3 flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <p className={`text-sm font-medium ${
                  notification.unread 
                    ? 'text-gray-900 dark:text-white' 
                    : 'text-gray-700 dark:text-gray-300'
                }`}>
                  {notification.title}
                </p>
                <button
                  onClick={() => deleteNotification(notification.id)}
                  className="ml-2 flex-shrink-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  ×
                </button>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                {notification.description}
              </p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {notification.time}
                </span>
                {notification.unread && (
                  <button
                    onClick={() => markAsRead(notification.id)}
                    className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium"
                  >
                    Mark read
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Header