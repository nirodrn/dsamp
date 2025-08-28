import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Heart, MapPin, Calendar, Users } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import ProgressBar from '../../components/common/ProgressBar';

const CampaignList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Campaigns' },
    { id: 'education', name: 'Education' },
    { id: 'healthcare', name: 'Healthcare' },
    { id: 'environment', name: 'Environment' },
    { id: 'disaster', name: 'Disaster Relief' },
    { id: 'community', name: 'Community' },
    { id: 'animal', name: 'Animal Welfare' }
  ];

  const campaigns = [
    {
      id: 1,
      title: 'Clean Water for Rural Communities',
      description: 'Providing clean drinking water access to remote villages in developing regions.',
      raised: 45000,
      goal: 75000,
      image: 'https://images.pexels.com/photos/1125135/pexels-photo-1125135.jpeg?w=400&h=250&fit=crop',
      category: 'community',
      location: 'Kenya',
      daysLeft: 23,
      donors: 342,
      leader: 'Water for All Foundation'
    },
    {
      id: 2,
      title: 'Education for All Children',
      description: 'Building schools and providing educational resources for underprivileged children.',
      raised: 32000,
      goal: 50000,
      image: 'https://images.pexels.com/photos/5088017/pexels-photo-5088017.jpeg?w=400&h=250&fit=crop',
      category: 'education',
      location: 'India',
      daysLeft: 45,
      donors: 256,
      leader: 'Global Education Initiative'
    },
    {
      id: 3,
      title: 'Medical Aid for Disaster Relief',
      description: 'Emergency medical supplies and healthcare services for disaster-affected areas.',
      raised: 28000,
      goal: 40000,
      image: 'https://images.pexels.com/photos/4033148/pexels-photo-4033148.jpeg?w=400&h=250&fit=crop',
      category: 'disaster',
      location: 'Philippines',
      daysLeft: 12,
      donors: 189,
      leader: 'Emergency Response Team'
    },
    {
      id: 4,
      title: 'Save the Rainforest',
      description: 'Protecting and restoring critical rainforest habitats for future generations.',
      raised: 67000,
      goal: 100000,
      image: 'https://images.pexels.com/photos/1179229/pexels-photo-1179229.jpeg?w=400&h=250&fit=crop',
      category: 'environment',
      location: 'Brazil',
      daysLeft: 67,
      donors: 423,
      leader: 'Forest Conservation Society'
    },
    {
      id: 5,
      title: 'Mobile Health Clinics',
      description: 'Bringing healthcare services to remote communities through mobile clinics.',
      raised: 41000,
      goal: 60000,
      image: 'https://images.pexels.com/photos/6749778/pexels-photo-6749778.jpeg?w=400&h=250&fit=crop',
      category: 'healthcare',
      location: 'Tanzania',
      daysLeft: 34,
      donors: 298,
      leader: 'Healthcare Heroes'
    },
    {
      id: 6,
      title: 'Animal Shelter Support',
      description: 'Supporting local animal shelters with food, medical care, and facility improvements.',
      raised: 18500,
      goal: 25000,
      image: 'https://images.pexels.com/photos/2253275/pexels-photo-2253275.jpeg?w=400&h=250&fit=crop',
      category: 'animal',
      location: 'United States',
      daysLeft: 56,
      donors: 145,
      leader: 'Animal Rescue Network'
    }
  ];

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || campaign.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    // Header Section
    React.createElement('section', { className: 'gradient-bg text-white py-16' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'text-center' },
          React.createElement('h1', { className: 'text-4xl md:text-5xl font-bold mb-4' }, 'Explore Campaigns'),
          React.createElement('p', { className: 'text-xl mb-8 opacity-90' }, 
            'Discover meaningful causes and make a difference today'
          ),
          React.createElement('div', { className: 'max-w-2xl mx-auto' },
            React.createElement('div', { className: 'relative' },
              React.createElement('input', {
                type: 'text',
                placeholder: 'Search campaigns...',
                value: searchTerm,
                onChange: (e) => setSearchTerm(e.target.value),
                className: 'w-full px-4 py-3 pl-12 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white'
              }),
              React.createElement(Search, { className: 'absolute left-4 top-3.5 h-5 w-5 text-gray-400' })
            )
          )
        )
      )
    ),

    // Filters
    React.createElement('section', { className: 'py-8 bg-white border-b' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'flex flex-wrap items-center gap-4' },
          React.createElement('div', { className: 'flex items-center' },
            React.createElement(Filter, { className: 'h-5 w-5 text-gray-500 mr-2' }),
            React.createElement('span', { className: 'text-gray-700 font-medium' }, 'Filter by:')
          ),
          React.createElement('div', { className: 'flex flex-wrap gap-2' },
            categories.map(category =>
              React.createElement('button', {
                key: category.id,
                onClick: () => setSelectedCategory(category.id),
                className: `px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`
              }, category.name)
            )
          )
        ),
        React.createElement('div', { className: 'mt-4 text-gray-600' },
          React.createElement('span', null, `Showing ${filteredCampaigns.length} campaign${filteredCampaigns.length !== 1 ? 's' : ''}`)
        )
      )
    ),

    // Campaign Grid
    React.createElement('section', { className: 'py-12' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8' },
          filteredCampaigns.map(campaign =>
            React.createElement('div', { key: campaign.id, className: 'card hover:shadow-xl transition-all duration-300' },
              React.createElement('div', { className: 'relative' },
                React.createElement('img', {
                  src: campaign.image,
                  alt: campaign.title,
                  className: 'w-full h-48 object-cover rounded-lg mb-4'
                }),
                React.createElement('div', { className: 'absolute top-3 right-3' },
                  React.createElement('span', { className: `inline-block bg-${campaign.category === 'education' ? 'blue' : campaign.category === 'healthcare' ? 'green' : campaign.category === 'environment' ? 'green' : campaign.category === 'disaster' ? 'red' : 'purple'}-500 text-white px-2 py-1 rounded-full text-xs font-medium` }, 
                    categories.find(cat => cat.id === campaign.category)?.name
                  )
                )
              ),
              React.createElement('h3', { className: 'text-xl font-semibold text-gray-900 mb-2' }, campaign.title),
              React.createElement('p', { className: 'text-gray-600 mb-4 line-clamp-2' }, campaign.description),
              
              // Campaign Stats
              React.createElement('div', { className: 'space-y-3 mb-4' },
                React.createElement('div', { className: 'flex items-center text-sm text-gray-500' },
                  React.createElement(MapPin, { className: 'h-4 w-4 mr-1' }),
                  React.createElement('span', null, campaign.location)
                ),
                React.createElement('div', { className: 'flex items-center justify-between text-sm text-gray-500' },
                  React.createElement('div', { className: 'flex items-center' },
                    React.createElement(Calendar, { className: 'h-4 w-4 mr-1' }),
                    React.createElement('span', null, `${campaign.daysLeft} days left`)
                  ),
                  React.createElement('div', { className: 'flex items-center' },
                    React.createElement(Users, { className: 'h-4 w-4 mr-1' }),
                    React.createElement('span', null, `${campaign.donors} donors`)
                  )
                )
              ),

              // Progress Bar
              React.createElement(ProgressBar, {
                current: campaign.raised,
                target: campaign.goal,
                showLabels: true,
                showPercentage: true,
                size: 'medium'
              }),

              React.createElement('div', { className: 'mt-4 pt-4 border-t border-gray-100' },
                React.createElement('p', { className: 'text-sm text-gray-500 mb-3' }, 
                  `by ${campaign.leader}`
                ),
                React.createElement('div', { className: 'flex space-x-2' },
                  React.createElement(Link, {
                    to: `/campaign/${campaign.id}`,
                    className: 'flex-1 btn-primary text-center'
                  }, 'Learn More'),
                  React.createElement('button', {
                    className: 'px-4 py-2 border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-colors'
                  },
                    React.createElement(Heart, { className: 'h-5 w-5' })
                  )
                )
              )
            )
          )
        ),

        // No Results
        filteredCampaigns.length === 0 && React.createElement('div', { className: 'text-center py-12' },
          React.createElement('p', { className: 'text-xl text-gray-500 mb-4' }, 'No campaigns found matching your criteria'),
          React.createElement('button', {
            onClick: () => {
              setSearchTerm('');
              setSelectedCategory('all');
            },
            className: 'btn-primary'
          }, 'Clear Filters')
        )
      )
    ),

    React.createElement(Footer)
  );
};

export default CampaignList;