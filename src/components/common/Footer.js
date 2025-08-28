import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Facebook, Twitter, Instagram, Mail } from 'lucide-react';

const Footer = () => {
  return React.createElement('footer', {
    className: 'bg-gray-900 text-white'
  },
    React.createElement('div', {
      className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'
    },
      React.createElement('div', {
        className: 'grid grid-cols-1 md:grid-cols-4 gap-8'
      },
        React.createElement('div', {
          className: 'space-y-4'
        },
          React.createElement('div', {
            className: 'flex items-center space-x-2'
          },
            React.createElement(Heart, {
              className: 'h-8 w-8 text-primary'
            }),
            React.createElement('span', {
              className: 'text-xl font-bold'
            }, 'CharityConnect')
          ),
          React.createElement('p', {
            className: 'text-gray-400'
          }, 'Connecting hearts with causes. Making a difference one donation at a time.')
        ),
        React.createElement('div', null,
          React.createElement('h3', {
            className: 'text-lg font-semibold mb-4'
          }, 'Quick Links'),
          React.createElement('ul', {
            className: 'space-y-2'
          },
            React.createElement('li', null,
              React.createElement(Link, {
                to: '/campaigns',
                className: 'text-gray-400 hover:text-white transition-colors'
              }, 'Browse Campaigns')
            ),
            React.createElement('li', null,
              React.createElement(Link, {
                to: '/impact',
                className: 'text-gray-400 hover:text-white transition-colors'
              }, 'Impact Reports')
            ),
            React.createElement('li', null,
              React.createElement(Link, {
                to: '/about',
                className: 'text-gray-400 hover:text-white transition-colors'
              }, 'About Us')
            ),
            React.createElement('li', null,
              React.createElement(Link, {
                to: '/help',
                className: 'text-gray-400 hover:text-white transition-colors'
              }, 'Help Center')
            )
          )
        ),
        React.createElement('div', null,
          React.createElement('h3', {
            className: 'text-lg font-semibold mb-4'
          }, 'Legal'),
          React.createElement('ul', {
            className: 'space-y-2'
          },
            React.createElement('li', null,
              React.createElement(Link, {
                to: '/policies',
                className: 'text-gray-400 hover:text-white transition-colors'
              }, 'Privacy Policy')
            ),
            React.createElement('li', null,
              React.createElement(Link, {
                to: '/policies',
                className: 'text-gray-400 hover:text-white transition-colors'
              }, 'Terms of Service')
            ),
            React.createElement('li', null,
              React.createElement(Link, {
                to: '/contact',
                className: 'text-gray-400 hover:text-white transition-colors'
              }, 'Contact Us')
            )
          )
        ),
        React.createElement('div', null,
          React.createElement('h3', {
            className: 'text-lg font-semibold mb-4'
          }, 'Follow Us'),
          React.createElement('div', {
            className: 'flex space-x-4'
          },
            React.createElement('a', {
              href: '#',
              className: 'text-gray-400 hover:text-white transition-colors'
            },
              React.createElement(Facebook, { className: 'h-6 w-6' })
            ),
            React.createElement('a', {
              href: '#',
              className: 'text-gray-400 hover:text-white transition-colors'
            },
              React.createElement(Twitter, { className: 'h-6 w-6' })
            ),
            React.createElement('a', {
              href: '#',
              className: 'text-gray-400 hover:text-white transition-colors'
            },
              React.createElement(Instagram, { className: 'h-6 w-6' })
            ),
            React.createElement('a', {
              href: '#',
              className: 'text-gray-400 hover:text-white transition-colors'
            },
              React.createElement(Mail, { className: 'h-6 w-6' })
            )
          )
        )
      )
    ),
    React.createElement('div', {
      className: 'border-t border-gray-800 py-6'
    },
      React.createElement('div', {
        className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400'
      },
        React.createElement('p', null, '© 2024 CharityConnect. All rights reserved.')
      )
    )
  );
};

export default Footer;