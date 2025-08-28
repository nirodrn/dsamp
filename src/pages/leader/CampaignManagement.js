import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Filter, Edit3, Eye, Users, Calendar, Target, TrendingUp } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import Card from '../../components/common/Card';
import ProgressBar from '../../components/common/ProgressBar';

const CampaignManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const campaigns = [
    {
      id: 1,
      title: 'Clean Water for Rural Communities',
      description: 'Providing clean drinking water access to remote villages in developing regions.',
      raised: 45000,
      goal: 75000,
      donors: 342,
      daysLeft: 23,
      status: 'active',
      category: 'Water & Sanitation',
      createdDate: '2024-10-01',
      image: 'https://images.pexels.com/photos/1125135/pexels-photo-1125135.jpeg?w=300&h=200&fit=crop'
    },
    {
      id: 2,
      title: 'Education for All Children',
      description: 'Building schools and providing educational resources for underprivileged children.',
      raised: 32000,
      goal: 50000,
      donors: 256,
      daysLeft: 45,
      status: 'active',
      category: 'Education',
      createdDate: '2024-09-15',
      image: 'https://images.pexels.com/photos/5088017/pexels-photo-5088017.jpeg?w=300&h=200&fit=crop'
    },
    {
      id: 3,
      title: 'Medical Aid for Disaster Relief',
      description: 'Emergency medical supplies and healthcare services for disaster-affected areas.',
      raised: 48000,
      goal: 60000,
      donors: 189,
      daysLeft: 12,
      status: 'urgent',
      category: 'Healthcare',
      createdDate: '2024-11-01',
      image: 'https://images.pexels.com/photos/4033148/pexels-photo-4033148.jpeg?w=300&h=200&fit=crop'
    },
    {
      id: 4,
      title: 'Save the Rainforest Initiative',
      description: 'Protecting and restoring critical rainforest habitats for future generations.',
      raised: 75000,
      goal: 75000,
      donors: 423,
      daysLeft: 0,
      status: 'completed',
      category: 'Environment',
      createdDate: '2024-08-01',
      image: 'https://images.pexels.com/photos/1179229/pexels-photo-1179229.jpeg?w=300&h=200&fit=crop'
    }
  ];

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || campaign.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'urgent': return 'bg-red-100 text-red-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const stats = {
    totalCampaigns: campaigns.length,
    activeCampaigns: campaigns.filter(c => c.status === 'active').length,
    totalRaised: campaigns.reduce((sum, c) => sum + c.raised, 0),
    totalDonors: campaigns.reduce((sum, c) => sum + c.donors, 0)
  };

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    React.createElement('div', { className: 'flex' },
      React.createElement(Sidebar),
      
      React.createElement('main', { className: 'flex-1 p-8' },
        React.createElement('div', { className: 'max-w-7xl mx-auto' },
          // Header
          React.createElement('div', { className: 'flex items-center justify-between mb-8' },
            React.createElement('div', null,
              React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 'Campaign Management'),
              React.createElement('p', { className: 'text-gray-600' }, 'Manage and monitor your campaigns')
            ),
            React.createElement('button', { className: 'btn-primary flex items-center' },
              React.createElement(Plus, { className: 'h-4 w-4 mr-2' }),
              'New Campaign'
            )
          ),

          // Stats Cards
          React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-4 gap-6 mb-8' },
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Target, { className: 'h-10 w-10 text-primary' })
              ),
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, stats.totalCampaigns),
              React.createElement('div', { className: 'text-gray-600' }, 'Total Campaigns')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(TrendingUp, { className: 'h-10 w-10 text-green-600' })
              ),
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, stats.activeCampaigns),
              React.createElement('div', { className: 'text-gray-600' }, 'Active Campaigns')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Target, { className: 'h-10 w-10 text-secondary' })
              ),
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, 
                `$${stats.totalRaised.toLocaleString()}`
              ),
              React.createElement('div', { className: 'text-gray-600' }, 'Total Raised')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Users, { className: 'h-10 w-10 text-accent' })
              ),
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, stats.totalDonors),
              React.createElement('div', { className: 'text-gray-600' }, 'Total Donors')
            )
          ),

          // Filters
          React.createElement(Card, { className: 'mb-6' },
            React.createElement('div', { className: 'flex flex-wrap items-center gap-4' },
              React.createElement('div', { className: 'flex-1 min-w-64' },
                React.createElement('div', { className: 'relative' },
                  React.createElement(Search, { className: 'absolute left-3 top-3 h-5 w-5 text-gray-400' }),
                  React.createElement('input', {
                    type: 'text',
                    placeholder: 'Search campaigns...',
                    value: searchTerm,
                    onChange: (e) => setSearchTerm(e.target.value),
                    className: 'w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                  })
                )
              ),
              React.createElement('div', { className: 'flex items-center space-x-2' },
                React.createElement(Filter, { className: 'h-5 w-5 text-gray-500' }),
                React.createElement('select', {
                  value: statusFilter,
                  onChange: (e) => setStatusFilter(e.target.value),
                  className: 'px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                },
                  React.createElement('option', { value: 'all' }, 'All Status'),
                  React.createElement('option', { value: 'active' }, 'Active'),
                  React.createElement('option', { value: 'urgent' }, 'Urgent'),
                  React.createElement('option', { value: 'completed' }, 'Completed'),
                  React.createElement('option', { value: 'draft' }, 'Draft')
                )
              )
            )
          ),

          // Campaigns Grid
          React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' },
            filteredCampaigns.map(campaign =>
              React.createElement(Card, { key: campaign.id, className: 'hover:shadow-xl transition-all duration-300' },
                React.createElement('div', { className: 'relative mb-4' },
                  React.createElement('img', {
                    src: campaign.image,
                    alt: campaign.title,
                    className: 'w-full h-32 object-cover rounded-lg'
                  }),
                  React.createElement('div', { className: 'absolute top-3 right-3' },
                    React.createElement('span', {
                      className: `inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(campaign.status)}`
                    }, campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1))
                  )
                ),
                React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 mb-2' }, campaign.title),
                React.createElement('p', { className: 'text-gray-600 text-sm mb-4 line-clamp-2' }, campaign.description),
                
                React.createElement('div', { className: 'mb-4' },
                  React.createElement(ProgressBar, {
                    current: campaign.raised,
                    target: campaign.goal,
                    showLabels: true,
                    showPercentage: true,
                    size: 'medium'
                  })
                ),

                React.createElement('div', { className: 'grid grid-cols-2 gap-4 text-sm text-gray-600 mb-4' },
                  React.createElement('div', { className: 'flex items-center' },
                    React.createElement(Users, { className: 'h-4 w-4 mr-1' }),
                    `${campaign.donors} donors`
                  ),
                  React.createElement('div', { className: 'flex items-center' },
                    React.createElement(Calendar, { className: 'h-4 w-4 mr-1' }),
                    campaign.status === 'completed' ? 'Completed' : `${campaign.daysLeft} days left`
                  )
                ),

                React.createElement('div', { className: 'flex space-x-2' },
                  React.createElement(Link, {
                    to: `/leader/campaign/${campaign.id}`,
                    className: 'flex-1 btn-primary text-sm text-center flex items-center justify-center'
                  },
                    React.createElement(Eye, { className: 'h-4 w-4 mr-1' }),
                    'View'
                  ),
                  React.createElement('button', { className: 'flex-1 btn-secondary text-sm flex items-center justify-center' },
                    React.createElement(Edit3, { className: 'h-4 w-4 mr-1' }),
                    'Edit'
                  )
                )
              )
            )
          ),

          // No Results
          filteredCampaigns.length === 0 && React.createElement(Card, { className: 'text-center py-12' },
            React.createElement('p', { className: 'text-xl text-gray-500 mb-4' }, 'No campaigns found'),
            React.createElement('button', {
              onClick: () => {
                setSearchTerm('');
                setStatusFilter('all');
              },
              className: 'btn-primary'
            }, 'Clear Filters')
          )
        )
      )
    )
  );
};

export default CampaignManagement;