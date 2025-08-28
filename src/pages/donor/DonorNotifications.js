import React, { useState } from 'react';
import { Bell, Heart, MessageCircle, TrendingUp, Settings, Check, Trash2, Filter } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import Card from '../../components/common/Card';

const DonorNotifications = () => {
  const [filter, setFilter] = useState('all');
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'campaign_update',
      title: 'Clean Water Project - Major Milestone!',
      message: 'The first well has been completed and is now serving 200 families in the village of Kibera.',
      campaign: 'Clean Water for Rural Communities',
      time: '2 hours ago',
      read: false,
      icon: TrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      id: 2,
      type: 'thank_you',
      title: 'Thank you for your donation!',
      message: 'Your $100 donation to the Education for All Children campaign is making a real difference.',
      campaign: 'Education for All Children',
      time: '1 day ago',
      read: false,
      icon: Heart,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      id: 3,
      type: 'campaign_update',
      title: 'New photos from the field',
      message: 'See the latest photos from the medical clinic construction site.',
      campaign: 'Medical Aid for Disaster Relief',
      time: '2 days ago',
      read: true,
      icon: MessageCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      id: 4,
      type: 'milestone',
      title: 'Campaign reached 75% of goal!',
      message: 'The Clean Water project you support has reached 75% of its funding goal.',
      campaign: 'Clean Water for Rural Communities',
      time: '3 days ago',
      read: true,
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      id: 5,
      type: 'reminder',
      title: 'Monthly donation reminder',
      message: 'Your monthly donation of $50 will be processed tomorrow.',
      campaign: 'Education for All Children',
      time: '1 week ago',
      read: true,
      icon: Bell,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ]);

  const filterOptions = [
    { value: 'all', label: 'All Notifications' },
    { value: 'unread', label: 'Unread' },
    { value: 'campaign_update', label: 'Campaign Updates' },
    { value: 'thank_you', label: 'Thank You Messages' },
    { value: 'milestone', label: 'Milestones' },
    { value: 'reminder', label: 'Reminders' }
  ];

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !notification.read;
    return notification.type === filter;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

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

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    React.createElement('div', { className: 'flex' },
      React.createElement(Sidebar),
      
      React.createElement('main', { className: 'flex-1 p-8' },
        React.createElement('div', { className: 'max-w-4xl mx-auto' },
          // Header
          React.createElement('div', { className: 'flex items-center justify-between mb-8' },
            React.createElement('div', null,
              React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 'Notifications'),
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
                        React.createElement('h3', {
                          className: `text-lg font-semibold text-gray-900 mb-1 ${
                            !notification.read ? 'font-bold' : ''
                          }`
                        }, notification.title),
                        React.createElement('p', { className: 'text-gray-600 mb-2' }, notification.message),
                        React.createElement('div', { className: 'flex items-center space-x-4 text-sm text-gray-500' },
                          React.createElement('span', null, notification.campaign),
                          React.createElement('span', null, '•'),
                          React.createElement('span', null, notification.time)
                        )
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
                )
              )
            )
          )
        )
      )
    )
  );
};

export default DonorNotifications;