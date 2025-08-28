import React from 'react';
import { Heart, Users, Target, Award, Shield, Globe } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';

const About = () => {
  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'Chief Executive Officer',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?w=300&h=300&fit=crop&crop=face',
      bio: 'Former nonprofit director with 15 years of experience in humanitarian work.'
    },
    {
      name: 'Michael Chen',
      role: 'Chief Technology Officer',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=300&h=300&fit=crop&crop=face',
      bio: 'Tech entrepreneur focused on building platforms for social good.'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Head of Operations',
      image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?w=300&h=300&fit=crop&crop=face',
      bio: 'Operations expert ensuring every donation reaches its intended destination.'
    }
  ];

  const values = [
    { icon: Heart, title: 'Compassion', description: 'We believe in the power of human kindness to change the world.' },
    { icon: Shield, title: 'Transparency', description: 'Every donation is tracked and reported with complete transparency.' },
    { icon: Users, title: 'Community', description: 'Building bridges between donors and causes that matter.' },
    { icon: Target, title: 'Impact', description: 'Measuring success by the real change we create together.' }
  ];

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    // Hero Section
    React.createElement('section', { className: 'gradient-bg text-white py-20' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'text-center' },
          React.createElement('h1', { className: 'text-5xl md:text-6xl font-bold mb-6' }, 'About CharityConnect'),
          React.createElement('p', { className: 'text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90' }, 
            'Connecting hearts with causes since 2020. We\'re on a mission to make charitable giving more transparent, impactful, and accessible to everyone.'
          )
        )
      )
    ),

    // Mission Section
    React.createElement('section', { className: 'py-16 bg-white' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-12 items-center' },
          React.createElement('div', null,
            React.createElement('h2', { className: 'text-4xl font-bold text-gray-900 mb-6' }, 'Our Mission'),
            React.createElement('p', { className: 'text-lg text-gray-600 mb-6' }, 
              'We believe that everyone deserves the opportunity to make a meaningful difference in the world. Our platform connects passionate donors with verified charitable campaigns, ensuring that every dollar donated creates maximum impact.'
            ),
            React.createElement('p', { className: 'text-lg text-gray-600 mb-6' }, 
              'Since our founding, we\'ve facilitated over $2.5 million in donations, supporting more than 1,200 campaigns worldwide. Our commitment to transparency and accountability has made us a trusted partner for both donors and charitable organizations.'
            ),
            React.createElement('div', { className: 'grid grid-cols-2 gap-6 mt-8' },
              [
                { icon: Globe, label: '50+ Countries', value: 'Global Reach' },
                { icon: Users, label: '50,000+', value: 'Active Donors' }
              ].map((stat, index) =>
                React.createElement('div', { key: index, className: 'text-center p-4 bg-gray-50 rounded-lg' },
                  React.createElement(stat.icon, { className: 'h-8 w-8 text-primary mx-auto mb-2' }),
                  React.createElement('div', { className: 'text-2xl font-bold text-gray-900' }, stat.label),
                  React.createElement('div', { className: 'text-gray-600' }, stat.value)
                )
              )
            )
          ),
          React.createElement('div', { className: 'flex justify-center' },
            React.createElement('img', {
              src: 'https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?w=600&h=400&fit=crop',
              alt: 'Team collaboration',
              className: 'rounded-lg shadow-xl'
            })
          )
        )
      )
    ),

    // Values Section
    React.createElement('section', { className: 'py-16 bg-gray-50' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'text-center mb-12' },
          React.createElement('h2', { className: 'text-4xl font-bold text-gray-900 mb-4' }, 'Our Values'),
          React.createElement('p', { className: 'text-xl text-gray-600 max-w-3xl mx-auto' }, 
            'These core principles guide everything we do and shape our commitment to creating positive change.'
          )
        ),
        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8' },
          values.map((value, index) =>
            React.createElement('div', { key: index, className: 'card text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement('div', { className: 'bg-primary/10 p-4 rounded-full' },
                  React.createElement(value.icon, { className: 'h-8 w-8 text-primary' })
                )
              ),
              React.createElement('h3', { className: 'text-xl font-semibold text-gray-900 mb-3' }, value.title),
              React.createElement('p', { className: 'text-gray-600' }, value.description)
            )
          )
        )
      )
    ),

    // Team Section
    React.createElement('section', { className: 'py-16 bg-white' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'text-center mb-12' },
          React.createElement('h2', { className: 'text-4xl font-bold text-gray-900 mb-4' }, 'Meet Our Team'),
          React.createElement('p', { className: 'text-xl text-gray-600 max-w-3xl mx-auto' }, 
            'Passionate individuals dedicated to making charitable giving more effective and transparent.'
          )
        ),
        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-8' },
          teamMembers.map((member, index) =>
            React.createElement('div', { key: index, className: 'card text-center' },
              React.createElement('img', {
                src: member.image,
                alt: member.name,
                className: 'w-32 h-32 rounded-full mx-auto mb-4 object-cover'
              }),
              React.createElement('h3', { className: 'text-xl font-semibold text-gray-900 mb-2' }, member.name),
              React.createElement('p', { className: 'text-primary font-medium mb-3' }, member.role),
              React.createElement('p', { className: 'text-gray-600' }, member.bio)
            )
          )
        )
      )
    ),

    // Impact Section
    React.createElement('section', { className: 'py-16 bg-gray-50' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'text-center mb-12' },
          React.createElement('h2', { className: 'text-4xl font-bold text-gray-900 mb-4' }, 'Our Impact'),
          React.createElement('p', { className: 'text-xl text-gray-600 max-w-3xl mx-auto' }, 
            'Together, we\'ve created meaningful change across the globe.'
          )
        ),
        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8' },
          [
            { value: '$2.5M+', label: 'Total Donated', icon: Heart },
            { value: '1,200+', label: 'Campaigns Funded', icon: Target },
            { value: '50,000+', label: 'Lives Impacted', icon: Users },
            { value: '95%', label: 'Campaign Success Rate', icon: Award }
          ].map((stat, index) =>
            React.createElement('div', { key: index, className: 'card text-center' },
              React.createElement(stat.icon, { className: 'h-12 w-12 text-primary mx-auto mb-4' }),
              React.createElement('div', { className: 'text-3xl font-bold text-gray-900 mb-2' }, stat.value),
              React.createElement('div', { className: 'text-gray-600' }, stat.label)
            )
          )
        )
      )
    ),

    React.createElement(Footer)
  );
};

export default About;