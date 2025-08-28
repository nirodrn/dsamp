import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Heart, Bell, User, Menu, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, userRole, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardLink = () => {
    switch (userRole) {
      case 'donor': return '/donor/dashboard';
      case 'leader': return '/leader/dashboard';
      case 'admin': return '/admin/dashboard';
      default: return '/';
    }
  };

  return React.createElement('nav', {
    className: 'bg-white shadow-lg sticky top-0 z-50'
  },
    React.createElement('div', {
      className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'
    },
      React.createElement('div', {
        className: 'flex justify-between h-16'
      },
        React.createElement('div', {
          className: 'flex items-center'
        },
          React.createElement(Link, {
            to: '/',
            className: 'flex items-center space-x-2'
          },
            React.createElement(Heart, {
              className: 'h-8 w-8 text-primary'
            }),
            React.createElement('span', {
              className: 'text-xl font-bold text-gray-900'
            }, 'CharityConnect')
          )
        ),
        React.createElement('div', {
          className: 'hidden md:flex items-center space-x-6'
        },
          React.createElement(Link, {
            to: '/campaigns',
            className: 'text-gray-700 hover:text-primary transition-colors'
          }, 'Campaigns'),
          React.createElement(Link, {
            to: '/impact',
            className: 'text-gray-700 hover:text-primary transition-colors'
          }, 'Impact'),
          React.createElement(Link, {
            to: '/about',
            className: 'text-gray-700 hover:text-primary transition-colors'
          }, 'About'),
          user ? [
            React.createElement(Link, {
              key: 'dashboard',
              to: getDashboardLink(),
              className: 'text-gray-700 hover:text-primary transition-colors'
            }, 'Dashboard'),
            React.createElement(Link, {
              key: 'notifications',
              to: `/${userRole}/notifications`,
              className: 'text-gray-700 hover:text-primary transition-colors relative'
            },
              React.createElement(Bell, { className: 'h-5 w-5' }),
              React.createElement('span', {
                className: 'absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center'
              }, '3')
            ),
            React.createElement('div', {
              key: 'user-menu',
              className: 'flex items-center space-x-3'
            },
              React.createElement('img', {
                src: user.avatar,
                alt: user.name,
                className: 'h-8 w-8 rounded-full'
              }),
              React.createElement('span', {
                className: 'text-gray-700'
              }, user.name),
              React.createElement('button', {
                onClick: handleLogout,
                className: 'text-gray-500 hover:text-red-500 transition-colors'
              },
                React.createElement(LogOut, { className: 'h-5 w-5' })
              )
            )
          ] : [
            React.createElement(Link, {
              key: 'login',
              to: '/login',
              className: 'text-gray-700 hover:text-primary transition-colors'
            }, 'Login'),
            React.createElement(Link, {
              key: 'register',
              to: '/register',
              className: 'btn-primary'
            }, 'Register')
          ]
        ),
        React.createElement('div', {
          className: 'md:hidden flex items-center'
        },
          React.createElement('button', {
            className: 'text-gray-700'
          },
            React.createElement(Menu, { className: 'h-6 w-6' })
          )
        )
      )
    )
  );
};

export default Navbar;