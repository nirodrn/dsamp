import React from 'react';
import { TrendingUp, Users, Heart, Globe, Award, Target } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import ImpactChart from '../../components/charts/ImpactChart';
import DonationChart from '../../components/charts/DonationChart';

const ImpactReport = () => {
  const impactStats = [
    { icon: Heart, value: '$2.5M+', label: 'Total Donated', change: '+15%' },
    { icon: Users, value: '50,000+', label: 'Lives Impacted', change: '+23%' },
    { icon: Target, value: '1,200+', label: 'Campaigns Funded', change: '+18%' },
    { icon: Globe, value: '50+', label: 'Countries Reached', change: '+12%' }
  ];

  const categoryImpact = [
    { category: 'Education', amount: 875000, projects: 320, beneficiaries: 15000 },
    { category: 'Healthcare', amount: 625000, projects: 180, beneficiaries: 12000 },
    { category: 'Environment', amount: 500000, projects: 150, beneficiaries: 8000 },
    { category: 'Disaster Relief', amount: 375000, projects: 95, beneficiaries: 10000 },
    { category: 'Community Development', amount: 125000, projects: 85, beneficiaries: 5000 }
  ];

  const successStories = [
    {
      title: 'Clean Water Initiative - Kenya',
      description: 'Provided clean water access to 15 villages, serving over 3,000 people daily.',
      image: 'https://images.pexels.com/photos/1125135/pexels-photo-1125135.jpeg?w=400&h=250&fit=crop',
      impact: '3,000 people served',
      amount: '$45,000'
    },
    {
      title: 'School Building Project - India',
      description: 'Built 5 new schools providing education to over 1,200 children in rural areas.',
      image: 'https://images.pexels.com/photos/5088017/pexels-photo-5088017.jpeg?w=400&h=250&fit=crop',
      impact: '1,200 children educated',
      amount: '$120,000'
    },
    {
      title: 'Medical Clinic - Philippines',
      description: 'Established mobile medical clinics serving remote communities with healthcare.',
      image: 'https://images.pexels.com/photos/4033148/pexels-photo-4033148.jpeg?w=400&h=250&fit=crop',
      impact: '5,000 patients treated',
      amount: '$75,000'
    }
  ];

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    // Hero Section
    React.createElement('section', { className: 'gradient-bg text-white py-20' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'text-center' },
          React.createElement('h1', { className: 'text-5xl md:text-6xl font-bold mb-6' }, 'Impact Report 2024'),
          React.createElement('p', { className: 'text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90' }, 
            'See how your donations are creating real change around the world. Together, we\'re making a lasting impact.'
          )
        )
      )
    ),

    // Impact Stats
    React.createElement('section', { className: 'py-16 bg-white' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'text-center mb-12' },
          React.createElement('h2', { className: 'text-4xl font-bold text-gray-900 mb-4' }, 'Our Global Impact'),
          React.createElement('p', { className: 'text-xl text-gray-600' }, 
            'Measurable results from your generous contributions'
          )
        ),
        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8' },
          impactStats.map((stat, index) =>
            React.createElement('div', { key: index, className: 'card text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement('div', { className: 'bg-primary/10 p-4 rounded-full' },
                  React.createElement(stat.icon, { className: 'h-8 w-8 text-primary' })
                )
              ),
              React.createElement('div', { className: 'text-3xl font-bold text-gray-900 mb-2' }, stat.value),
              React.createElement('div', { className: 'text-gray-600 mb-2' }, stat.label),
              React.createElement('div', { className: 'text-green-600 font-medium text-sm' }, 
                React.createElement(TrendingUp, { className: 'h-4 w-4 inline mr-1' }),
                stat.change, ' this year'
              )
            )
          )
        )
      )
    ),

    // Charts Section
    React.createElement('section', { className: 'py-16 bg-gray-50' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-8' },
          React.createElement('div', { className: 'card' },
            React.createElement(DonationChart, { title: 'Donation Growth Over Time' })
          ),
          React.createElement('div', { className: 'card' },
            React.createElement(ImpactChart, { title: 'Fund Distribution by Category' })
          )
        )
      )
    ),

    // Category Breakdown
    React.createElement('section', { className: 'py-16 bg-white' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'text-center mb-12' },
          React.createElement('h2', { className: 'text-4xl font-bold text-gray-900 mb-4' }, 'Impact by Category'),
          React.createElement('p', { className: 'text-xl text-gray-600' }, 
            'Detailed breakdown of how funds were allocated across different causes'
          )
        ),
        React.createElement('div', { className: 'space-y-6' },
          categoryImpact.map((category, index) =>
            React.createElement('div', { key: index, className: 'card' },
              React.createElement('div', { className: 'flex flex-col md:flex-row md:items-center justify-between' },
                React.createElement('div', { className: 'mb-4 md:mb-0' },
                  React.createElement('h3', { className: 'text-xl font-semibold text-gray-900 mb-2' }, category.category),
                  React.createElement('div', { className: 'flex flex-wrap gap-4 text-sm text-gray-600' },
                    React.createElement('span', null, `${category.projects} projects`),
                    React.createElement('span', null, `${category.beneficiaries.toLocaleString()} beneficiaries`)
                  )
                ),
                React.createElement('div', { className: 'text-right' },
                  React.createElement('div', { className: 'text-2xl font-bold text-primary' }, 
                    `$${category.amount.toLocaleString()}`
                  ),
                  React.createElement('div', { className: 'text-gray-600' }, 'Total Impact')
                )
              )
            )
          )
        )
      )
    ),

    // Success Stories
    React.createElement('section', { className: 'py-16 bg-gray-50' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'text-center mb-12' },
          React.createElement('h2', { className: 'text-4xl font-bold text-gray-900 mb-4' }, 'Success Stories'),
          React.createElement('p', { className: 'text-xl text-gray-600' }, 
            'Real stories of change made possible by your donations'
          )
        ),
        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8' },
          successStories.map((story, index) =>
            React.createElement('div', { key: index, className: 'card' },
              React.createElement('img', {
                src: story.image,
                alt: story.title,
                className: 'w-full h-48 object-cover rounded-lg mb-4'
              }),
              React.createElement('h3', { className: 'text-xl font-semibold text-gray-900 mb-3' }, story.title),
              React.createElement('p', { className: 'text-gray-600 mb-4' }, story.description),
              React.createElement('div', { className: 'flex justify-between items-center pt-4 border-t border-gray-100' },
                React.createElement('div', null,
                  React.createElement('div', { className: 'text-sm text-gray-500' }, 'Impact'),
                  React.createElement('div', { className: 'font-medium text-gray-900' }, story.impact)
                ),
                React.createElement('div', { className: 'text-right' },
                  React.createElement('div', { className: 'text-sm text-gray-500' }, 'Funded'),
                  React.createElement('div', { className: 'font-medium text-primary' }, story.amount)
                )
              )
            )
          )
        )
      )
    ),

    // Call to Action
    React.createElement('section', { className: 'py-16 gradient-bg text-white' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center' },
        React.createElement('div', { className: 'flex justify-center mb-6' },
          React.createElement(Award, { className: 'h-16 w-16' })
        ),
        React.createElement('h2', { className: 'text-4xl font-bold mb-6' }, 'Be Part of the Next Impact Report'),
        React.createElement('p', { className: 'text-xl mb-8 max-w-2xl mx-auto opacity-90' }, 
          'Your donation today could be featured in next year\'s success stories. Join thousands of donors making a real difference.'
        ),
        React.createElement('div', { className: 'flex flex-col sm:flex-row gap-4 justify-center' },
          React.createElement('a', {
            href: '/campaigns',
            className: 'bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1'
          }, 'Explore Campaigns'),
          React.createElement('a', {
            href: '/register',
            className: 'border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary transition-all duration-300'
          }, 'Start Donating')
        )
      )
    ),

    React.createElement(Footer)
  );
};

export default ImpactReport;