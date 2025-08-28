import React, { useState } from 'react';
import { Bell, AlertTriangle, Info, CheckCircle, XCircle, Settings, Check, Trash2, Filter, Send } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import Card from '../../components/common/Card';

const AdminNotifications = () => {
  const [filter, setFilter] = useState('all');
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'critical',
      title: 'System Security Alert',
      message: 'Multiple failed login attempts detected from IP 192.168.1.100. Account temporarily locked.',
      time: '5 minutes ago',
      read: false,
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      priority: 'high'
    },
    {
      id: 2,
      type: 'campaign',
      title: 'Campaign Approval Required',
      message: 'New campaign "Emergency Flood Relief" submitted by Sarah Johnson requires approval.',
      time: '15 minutes ago',
      read: false,
      icon: Bell,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      priority: 'medium'
    },
    {
      id: 3,
      type: 'payment',
      title: 'Large Donation Received',
      message: 'Donation of $5,000 received for "Clean Water Initiative" campaign.',
      time: '1 hour ago',
      read: true,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      priority: 'low'
    },
    {
      id: 4,
      type: 'system',
      title: 'Database Backup Completed',
      message: 'Daily database backup completed successfully at 2:00 AM.',
      time: '3 hours ago',
      read: true,
      icon: Info,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      priority: 'low'
    },
    {
      id: 5,
      type: 'user',
      title: 'Suspicious User Activity',
      message: 'User account "suspicious@email.com" flagged for unusual donation patterns.',
      time: '6 hours ago',
      read: false,
      icon: AlertTriangle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      priority: 'high'
    },
    {
      id: 6,
      type: 'campaign',
      title: 'Campaign Goal Reached',
      message: 'Campaign "Medical Equipment Fund" has reached 100% of its funding goal.',
      time: '8 hours ago',
      read: true,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      priority: 'low'
    },
    {
      id: 7,
      type: 'system',
      title: 'Server Maintenance Scheduled',
      message: 'Scheduled maintenance window: Sunday 2:00 AM - 4:00 AM EST.',
      time: '1 day ago',
      read: true,
      icon: Info,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      priority: 'medium'
    },
    {
      id: 8,
      type: 'payment',
      title: 'Payment Processing Error',
      message: 'Payment processing failed for donation ID #12345. Manual review required.',
      time: '1 day ago',
      read: false,
      icon: XCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      priority: 'high'
    }
  ]);

  const filterOptions = [
    { value: 'all', label: 'All Notifications' },
    { value: 'unread', label: 'Unread' },
    { value: 'critical', label: 'Critical' },
    { value: 'campaign', label: 'Campaigns' },
    { value: 'payment', label: 'Payments' },
    { value: 'system', label: 'System' },
    { value: 'user', label: 'Users' }
  ];

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !notification.read;
    return notification.type === filter;
  });

  const unreadCount = notifications.filter(n => !n.read).length;
  const criticalCount = notifications.filter(n => n.priority === 'high' && !n.read).length;

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  const notificationStats = {
    total: notifications.length,
    unread: unreadCount,
    critical: criticalCount,
    system: notifications.filter(n => n.type === 'system').length
  };

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    React.createElement('div', { className: 'flex' },
      React.createElement(Sidebar),
      
      React.createElement('main', { className: 'flex-1 p-8' },
        React.createElement('div', { className: 'max-w-6xl mx-auto' },
          // Header
          React.createElement('div', { className: 'flex items-center justify-between mb-8' },
            React.createElement('div', null,
              React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 'Admin Notifications'),
              React.createElement('p', { className: 'text-gray-600' }, 
                `You have ${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}`
              )
            ),
            React.createElement('div', { className: 'flex space-x-3' },
              unreadCount > 0 && React.createElement('button', {
                onClick: markAllAsRead,
                className: 'flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors'
              },
                React.createElement(Check, { className: 'h-4 w-4 mr-2' }),
                'Mark All Read'
              ),
              React.createElement('button', {
                className: 'flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors'
              },
                React.createElement(Settings, { className: 'h-4 w-4 mr-2' }),
                'Settings'
              )
            )
          ),

          // Stats Cards
          React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-4 gap-6 mb-8' },
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Bell, { className: 'h-10 w-10 text-primary' })
              ),
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, notificationStats.total),
              React.createElement('div', { className: 'text-gray-600' }, 'Total')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Bell, { className: 'h-10 w-10 text-orange-600' })
              ),
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, notificationStats.unread),
              React.createElement('div', { className: 'text-gray-600' }, 'Unread')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(AlertTriangle, { className: 'h-10 w-10 text-red-600' })
              ),
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, notificationStats.critical),
              React.createElement('div', { className: 'text-gray-600' }, 'Critical')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Info, { className: 'h-10 w-10 text-blue-600' })
              ),
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, notificationStats.system),
              React.createElement('div', { className: 'text-gray-600' }, 'System')
            )
          ),

          // Critical Alerts Banner
          criticalCount > 0 && React.createElement(Card, { className: 'mb-6 border-l-4 border-red-500 bg-red-50' },
            React.createElement('div', { className: 'flex items-center justify-between' },
              React.createElement('div', { className: 'flex items-center' },
                React.createElement(AlertTriangle, { className: 'h-6 w-6 text-red-600 mr-3' }),
                React.createElement('div', null,
                  React.createElement('h3', { className: 'font-semibold text-red-800' }, 'Critical Alerts Require Attention'),
                  React.createElement('p', { className: 'text-red-700' }, `${criticalCount} critical notification${criticalCount !== 1 ? 's' : ''} need${criticalCount === 1 ? 's' : ''} immediate review`)
                )
              ),
              React.createElement('button', { className: 'bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors' }, 'Review Now')
            )
          ),

          // Filters
          React.createElement(Card, { className: 'mb-6' },
            React.createElement('div', { className: 'flex items-center space-x-4' },
              React.createElement(Filter, { className: 'h-5 w-5 text-gray-500' }),
              React.createElement('div', { className: 'flex flex-wrap gap-2' },
                filterOptions.map(option =>
                  React.createElement('button', {
                    key: option.value,
                    onClick: () => setFilter(option.value),
                    className: `px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      filter === option.value
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`
                  }, option.label)
                )
              )
            )
          ),

          // Notifications List
          React.createElement('div', { className: 'space-y-4' },
            filteredNotifications.length === 0 ? React.createElement(Card, { className: 'text-center py-12' },
              React.createElement(Bell, { className: 'h-12 w-12 text-gray-400 mx-auto mb-4' }),
              React.createElement('h3', { className: 'text-lg font-medium text-gray-900 mb-2' }, 'No notifications'),
              React.createElement('p', { className: 'text-gray-600' }, 
                filter === 'all' 
                  ? 'You\'re all caught up! No new notifications.'
                  : `No ${filter.replace('_', ' ')} notifications found.`
              )
            ) : filteredNotifications.map(notification =>
              React.createElement(Card, {
                key: notification.id,
                className: `transition-all duration-200 hover:shadow-lg ${
                  !notification.read ? 'border-l-4 border-primary bg-blue-50/30' : ''
                } ${
                  notification.priority === 'high' ? 'ring-2 ring-red-200' : ''
                }`
              },
                React.createElement('div', { className: 'flex items-start space-x-4' },
                  React.createElement('div', {
                    className: `p-3 rounded-full ${notification.bgColor}`
                  },
                    React.createElement(notification.icon, {
                      className: `h-6 w-6 ${notification.color}`
                    })
                  ),
                  React.createElement('div', { className: 'flex-1 min-w-0' },
                    React.createElement('div', { className: 'flex items-start justify-between' },
                      React.createElement('div', { className: 'flex-1' },
                        React.createElement('div', { className: 'flex items-center space-x-2 mb-1' },
                          React.createElement('h3', {
                            className: `text-lg font-semibold text-gray-900 ${
                              !notification.read ? 'font-bold' : ''
                            }`
                          }, notification.title),
                          React.createElement('span', {
                            className: `px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(notification.priority)} bg-gray-100`
                          }, notification.priority),
                          notification.type && React.createElement('span', {
                            className: 'px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600'
                          }, notification.type)
                        ),
                        React.createElement('p', { className: 'text-gray-600 mb-2' }, notification.message),
                        React.createElement('div', { className: 'text-sm text-gray-500' }, notification.time)
                      ),
                      React.createElement('div', { className: 'flex items-center space-x-2 ml-4' },
                        !notification.read && React.createElement('button', {
                          onClick: () => markAsRead(notification.id),
                          className: 'p-2 text-gray-400 hover:text-primary transition-colors',
                          title: 'Mark as read'
                        },
                          React.createElement(Check, { className: 'h-4 w-4' })
                        ),
                        React.createElement('button', {
                          onClick: () => deleteNotification(notification.id),
                          className: 'p-2 text-gray-400 hover:text-red-600 transition-colors',
                          title: 'Delete notification'
                        },
                          React.createElement(Trash2, { className: 'h-4 w-4' })
                        )
                      )
                    ),
                    !notification.read && React.createElement('div', {
                      className: 'absolute top-4 right-4 w-3 h-3 bg-primary rounded-full'
                    })
                  )
                ),

                // Action buttons for specific notification types
                (notification.type === 'campaign' || notification.type === 'critical') && 
                React.createElement('div', { className: 'mt-4 pt-4 border-t border-gray-100 flex space-x-3' },
                  notification.type === 'campaign' && React.createElement('button', { 
                    className: 'btn-primary text-sm' 
                  }, 'Review Campaign'),
                  notification.type === 'critical' && React.createElement('button', { 
                    className: 'bg-red-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-700 transition-colors' 
                  }, 'Investigate'),
                  React.createElement('button', { 
                    className: 'btn-secondary text-sm' 
                  }, 'View Details')
                )
              )
            )
          ),

          // Bulk Actions
          filteredNotifications.length > 0 && React.createElement(Card, { className: 'mt-8' },
            React.createElement('div', { className: 'flex items-center justify-between' },
              React.createElement('h3', { className: 'text-lg font-semibold text-gray-900' }, 'Bulk Actions'),
              React.createElement('div', { className: 'flex space-x-3' },
                React.createElement('button', { className: 'btn-secondary flex items-center' },
                  React.createElement(Send, { className: 'h-4 w-4 mr-2' }),
                  'Send Test Notification'
                ),
                React.createElement('button', { className: 'btn-primary' }, 'Configure Alerts')
              )
            )
          )
        )
      )
    )
  );
};

export default AdminNotifications;