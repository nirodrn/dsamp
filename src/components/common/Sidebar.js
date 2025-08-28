import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { 
  LayoutDashboard, 
  Heart, 
  Users, 
  BarChart3, 
  Settings, 
  Bell, 
  User, 
  Target,
  MessageSquare,
  FileText,
  History,
  Trophy,
  CreditCard,
  UserCheck
} from 'lucide-react';

const Sidebar = () => {
  const { userRole } = useAuth();
  const location = useLocation();

  const getMenuItems = () => {
    switch (userRole) {
      case 'donor':
        return [
          { icon: LayoutDashboard, label: 'Dashboard', path: '/donor/dashboard' },
          { icon: User, label: 'Profile', path: '/donor/profile' },
          { icon: History, label: 'Donation History', path: '/donor/history' },
          { icon: Trophy, label: 'Leaderboard', path: '/donor/leaderboard' },
          { icon: Bell, label: 'Notifications', path: '/donor/notifications', badge: 3 },
        ];
      case 'leader':
        return [
          { icon: LayoutDashboard, label: 'Dashboard', path: '/leader/dashboard' },
          { icon: Target, label: 'My Campaigns', path: '/leader/campaigns' },
          { icon: MessageSquare, label: 'Communication', path: '/leader/communication' },
          { icon: BarChart3, label: 'Reports', path: '/leader/reports' },
          { icon: Bell, label: 'Notifications', path: '/leader/notifications', badge: 5 },
        ];
      case 'admin':
        return [
          { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard' },
          { icon: Target, label: 'Campaign Management', path: '/admin/campaigns' },
          { icon: CreditCard, label: 'Donation Tracking', path: '/admin/donations' },
          { icon: BarChart3, label: 'Impact Reports', path: '/admin/reports' },
          { icon: UserCheck, label: 'Donor Management', path: '/admin/donors' },
          { icon: Settings, label: 'Settings', path: '/admin/settings' },
          { icon: Bell, label: 'Notifications', path: '/admin/notifications', badge: 8 },
        ];
      default:
        return [];
    }
  };

  return React.createElement('div', {
    className: 'w-64 bg-white h-full shadow-lg'
  },
    React.createElement('div', {
      className: 'p-6 border-b border-gray-200'
    },
      React.createElement('h2', {
        className: 'text-lg font-semibold text-gray-900 capitalize'
      }, `${userRole} Panel`)
    ),
    React.createElement('nav', {
      className: 'mt-6'
    },
      React.createElement('div', {
        className: 'px-3 space-y-1'
      },
        getMenuItems().map((item, index) =>
          React.createElement(Link, {
            key: index,
            to: item.path,
            className: `group flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-colors ${
              location.pathname === item.path
                ? 'bg-primary text-white'
                : 'text-gray-700 hover:bg-gray-100 hover:text-primary'
            }`
          },
            React.createElement(item.icon, {
              className: `flex-shrink-0 w-5 h-5 mr-3 ${
                location.pathname === item.path ? 'text-white' : 'text-gray-500'
              }`
            }),
            item.label,
            item.badge && React.createElement('span', {
              className: 'ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded-full'
            }, item.badge)
          )
        )
      )
    )
  );
};

export default Sidebar;