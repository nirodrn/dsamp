import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, TrendingUp, Award, Bell, Calendar, Target } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import Card from '../../components/common/Card';
import ProgressBar from '../../components/common/ProgressBar';
import DonationChart from '../../components/charts/DonationChart';

const DonorDashboard = () => {
  const donorStats = {
    totalDonated: 2450,
    campaignsSupported: 8,
    donorGrade: 'Gold',
    impactScore: 92
  };

  const recentDonations = [
    {
      id: 1,
      campaign: 'Clean Water for Rural Communities',
      amount: 100,
      date: '2024-11-20',
      status: 'completed'
    },
    {
      id: 2,
      campaign: 'Education for All Children',
      amount: 250,
      date: '2024-11-15',
      status: 'completed'
    },
    {
      id: 3,
      campaign: 'Medical Aid for Disaster Relief',
      amount: 75,
      date: '2024-11-10',
      status: 'completed'
    }
  ];

  const supportedCampaigns = [
    {
      id: 1,
      title: 'Clean Water for Rural Communities',
      raised: 45000,
      goal: 75000,
      myContribution: 350,
      image: 'https://images.pexels.com/photos/1125135/pexels-photo-1125135.jpeg?w=300&h=200&fit=crop'
    },
    {
      id: 2,
      title: 'Education for All Children',
      raised: 32000,
      goal: 50000,
      myContribution: 500,
      image: 'https://images.pexels.com/photos/5088017/pexels-photo-5088017.jpeg?w=300&h=200&fit=crop'
    }
  ];

  const recentUpdates = [
    {
      id: 1,
      campaign: 'Clean Water for Rural Communities',
      title: 'First Well Completed!',
      date: '2024-11-18',
      excerpt: 'Thanks to your support, we\'ve completed our first well serving 200 families...'
    },
    {
      id: 2,
      campaign: 'Education for All Children',
      title: 'New School Construction Begins',
      date: '2024-11-16',
      excerpt: 'Construction has begun on the new primary school that will serve 300 children...'
    }
  ];

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    React.createElement('div', { className: 'flex' },
      React.createElement(Sidebar),
      
      React.createElement('main', { className: 'flex-1 p-8' },
        React.createElement('div', { className: 'max-w-7xl mx-auto' },
          // Header
          React.createElement('div', { className: 'mb-8' },
            React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 'Welcome back, John!'),
            React.createElement('p', { className: 'text-gray-600' }, 'Here\'s your impact summary and recent activity.')
          ),

          // Stats Cards
          React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8' },
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Heart, { className: 'h-12 w-12 text-primary' })
              ),
              React.createElement('div', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 
                `$${donorStats.totalDonated.toLocaleString()}`
              ),
              React.createElement('div', { className: 'text-gray-600' }, 'Total Donated'),
              React.createElement('div', { className: 'text-green-600 text-sm mt-2' }, '+$150 this month')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Target, { className: 'h-12 w-12 text-secondary' })
              ),
              React.createElement('div', { className: 'text-3xl font-bold text-gray-900 mb-2' }, donorStats.campaignsSupported),
              React.createElement('div', { className: 'text-gray-600' }, 'Campaigns Supported'),
              React.createElement('div', { className: 'text-blue-600 text-sm mt-2' }, '2 new this month')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Award, { className: 'h-12 w-12 text-warning' })
              ),
              React.createElement('div', { className: 'text-3xl font-bold text-gray-900 mb-2' }, donorStats.donorGrade),
              React.createElement('div', { className: 'text-gray-600' }, 'Donor Grade'),
              React.createElement('div', { className: 'text-yellow-600 text-sm mt-2' }, 'Platinum at $5,000')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(TrendingUp, { className: 'h-12 w-12 text-accent' })
              ),
              React.createElement('div', { className: 'text-3xl font-bold text-gray-900 mb-2' }, `${donorStats.impactScore}%`),
              React.createElement('div', { className: 'text-gray-600' }, 'Impact Score'),
              React.createElement('div', { className: 'text-green-600 text-sm mt-2' }, '+5% this month')
            )
          ),

          React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8' },
            // Donation Chart
            React.createElement(Card, null,
              React.createElement(DonationChart, { title: 'Your Donation History' })
            ),

            // Recent Activity
            React.createElement(Card, null,
              React.createElement('h2', { className: 'text-xl font-semibold text-gray-900 mb-6' }, 'Recent Donations'),
              React.createElement('div', { className: 'space-y-4' },
                recentDonations.map(donation =>
                  React.createElement('div', { key: donation.id, className: 'flex items-center justify-between p-4 bg-gray-50 rounded-lg' },
                    React.createElement('div', null,
                      React.createElement('h3', { className: 'font-medium text-gray-900' }, donation.campaign),
                      React.createElement('p', { className: 'text-sm text-gray-600' }, 
                        new Date(donation.date).toLocaleDateString()
                      )
                    ),
                    React.createElement('div', { className: 'text-right' },
                      React.createElement('div', { className: 'font-semibold text-primary' }, `$${donation.amount}`),
                      React.createElement('div', { className: 'text-xs text-green-600 capitalize' }, donation.status)
                    )
                  )
                )
              ),
              React.createElement(Link, {
                to: '/donor/history',
                className: 'block text-center text-primary hover:text-primary/80 font-medium mt-4'
              }, 'View All Donations →')
            )
          ),

          // Supported Campaigns
          React.createElement('div', { className: 'mb-8' },
            React.createElement('div', { className: 'flex items-center justify-between mb-6' },
              React.createElement('h2', { className: 'text-2xl font-bold text-gray-900' }, 'Your Supported Campaigns'),
              React.createElement(Link, {
                to: '/campaigns',
                className: 'text-primary hover:text-primary/80 font-medium'
              }, 'Explore More →')
            ),
            React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-6' },
              supportedCampaigns.map(campaign =>
                React.createElement(Card, { key: campaign.id },
                  React.createElement('img', {
                    src: campaign.image,
                    alt: campaign.title,
                    className: 'w-full h-32 object-cover rounded-lg mb-4'
                  }),
                  React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 mb-2' }, campaign.title),
                  React.createElement('div', { className: 'mb-4' },
                    React.createElement(ProgressBar, {
                      current: campaign.raised,
                      target: campaign.goal,
                      showLabels: true,
                      showPercentage: true,
                      size: 'medium'
                    })
                  ),
                  React.createElement('div', { className: 'flex justify-between items-center pt-4 border-t border-gray-100' },
                    React.createElement('div', null,
                      React.createElement('div', { className: 'text-sm text-gray-600' }, 'Your contribution'),
                      React.createElement('div', { className: 'font-semibold text-primary' }, `$${campaign.myContribution}`)
                    ),
                    React.createElement(Link, {
                      to: `/campaign/${campaign.id}`,
                      className: 'text-primary hover:text-primary/80 font-medium'
                    }, 'View Details →')
                  )
                )
              )
            )
          ),

          // Recent Updates
          React.createElement(Card, null,
            React.createElement('div', { className: 'flex items-center justify-between mb-6' },
              React.createElement('h2', { className: 'text-xl font-semibold text-gray-900' }, 'Recent Campaign Updates'),
              React.createElement(Link, {
                to: '/donor/notifications',
                className: 'flex items-center text-primary hover:text-primary/80'
              },
                React.createElement(Bell, { className: 'h-4 w-4 mr-1' }),
                'View All'
              )
            ),
            React.createElement('div', { className: 'space-y-4' },
              recentUpdates.map(update =>
                React.createElement('div', { key: update.id, className: 'border-l-4 border-primary pl-4' },
                  React.createElement('div', { className: 'flex items-center justify-between mb-2' },
                    React.createElement('h3', { className: 'font-medium text-gray-900' }, update.title),
                    React.createElement('span', { className: 'text-sm text-gray-500' }, 
                      new Date(update.date).toLocaleDateString()
                    )
                  ),
                  React.createElement('p', { className: 'text-sm text-gray-600 mb-2' }, update.campaign),
                  React.createElement('p', { className: 'text-gray-600' }, update.excerpt)
                )
              )
            )
          )
        )
      )
    )
  );
};

export default DonorDashboard;