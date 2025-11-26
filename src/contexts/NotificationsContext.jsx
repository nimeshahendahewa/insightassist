import React, { createContext, useContext, useState, useEffect } from 'react';

const NotificationsContext = createContext();

export const NotificationsProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  // Sample initial notifications (can replace this with API calls)
  const sampleNotifications = [
    {
      id: 1,
      title: 'New report available',
      description: 'The Q3 performance report is now available for your review.',
      time: '2 hours ago',
      unread: true,
      important: true,
      icon: 'report',
      date: 'today'
    },
    {
      id: 2,
      title: 'Meeting scheduled',
      description: 'Team meeting scheduled for tomorrow at 10:00 AM.',
      time: '4 hours ago',
      unread: true,
      important: false,
      icon: 'calendar',
      date: 'today'
    },
    {
      id: 3,
      title: 'Task assigned to you',
      description: 'You have been assigned to complete the API documentation.',
      time: '6 hours ago',
      unread: false,
      important: false,
      icon: 'task',
      date: 'today'
    },
    {
      id: 4,
      title: 'System update completed',
      description: 'The system has been updated to version 2.4.0.',
      time: 'Yesterday at 11:30 PM',
      unread: false,
      important: false,
      icon: 'system',
      date: 'yesterday'
    },
    {
      id: 5,
      title: 'New team member added',
      description: 'Emily Davis has joined the Marketing team.',
      time: 'Yesterday at 3:45 PM',
      unread: false,
      important: false,
      icon: 'user',
      date: 'yesterday'
    }
  ];

  useEffect(() => {
    // Load notifications (in a real app, this would be an API call)
    setNotifications(sampleNotifications);
  }, []);

  useEffect(() => {
    // Calculate unread count
    const count = notifications.filter(notification => notification.unread).length;
    setUnreadCount(count);
  }, [notifications]);

  const markAsRead = (notificationId) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === notificationId
          ? { ...notification, unread: false }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, unread: false }))
    );
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const deleteNotification = (notificationId) => {
    setNotifications(prev =>
      prev.filter(notification => notification.id !== notificationId)
    );
  };

  const toggleNotifications = () => {
    setIsNotificationsOpen(prev => !prev);
  };

  const closeNotifications = () => {
    setIsNotificationsOpen(false);
  };

  return (
    <NotificationsContext.Provider
      value={{
        notifications,
        unreadCount,
        isNotificationsOpen,
        toggleNotifications,
        closeNotifications,
        markAsRead,
        markAllAsRead,
        clearAll,
        deleteNotification
      }}
    >
      {children}
    </NotificationsContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationsContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationsProvider');
  }
  return context;
};