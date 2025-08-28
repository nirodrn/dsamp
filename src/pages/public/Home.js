import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Users, Target, TrendingUp, Award, Shield } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';

const Home = () => {
  const featuredCampaigns = [
    {
      id: 1,
      title: 'Clean Water for Rural Communities',
      description: 'Providing clean drinking water to villages in need',
      raised: 45000,
      goal: 75000,
      image: 'https://images.pexels.com/photos/1125135/pexels-photo-1125135.jpeg?w=400&h=250&fit=crop',
      category: 'Water & Sanitation'
    },
    {
      id: 2,
      title: 'Education for All Children',
      description: 'Building schools and providing educational resources',
      raised: 32000,
      goal: 50000,
      image: 'https://images.pexels.com/photos/5088017/pexels-photo-5088017.jpeg?w=400&h=250&fit=crop',
      category: 'Education'
    },
    {
      id: 3,
      title: 'Medical Aid for Disaster Relief',
      description: 'Emergency medical supplies for affected areas',
      raised: 28000,
      goal: 40000,
      image: 'https://images.pexels.com/photos/4033148/pexels-photo-4033148.jpeg?w=400&h=250&fit=crop',
      category: 'Healthcare'
    }
  ];

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    // Hero Section
    React.createElement('section', { className: 'gradient-bg text-white py-20' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'text-center' },
          React.createElement('h1', { className: 'text-5xl md:text-6xl font-bold mb-6' }, 
            'Make a Difference Today'
          ),
          React.createElement('p', { className: 'text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90' }, 
            'Connect with causes that matter. Support campaigns that create real impact in communities worldwide.'
          ),
          React.createElement('div', { className: 'flex flex-col sm:flex-row gap-4 justify-center' },
            React.createElement(Link, { 
              to: '/campaigns',
              className: 'bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1'
            }, 'Explore Campaigns'),
            React.createElement(Link, {
              to: '/register',
              className: 'border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary transition-all duration-300'
            }, 'Start Donating')
          )
        )
      )
    ),

    // Stats Section
    React.createElement('section', { className: 'py-16 bg-white' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'grid grid-cols-2 md:grid-cols-4 gap-8' },
          [
            { icon: Heart, value: '$2.5M+', label: 'Total Donated' },
            { icon: Users, value: '50K+', label: 'Active Donors' },
            { icon: Target, value: '1,200+', label: 'Campaigns Funded' },
            { icon: TrendingUp, value: '95%', label: 'Success Rate' }
          ].map((stat, index) =>
            React.createElement('div', { key: index, className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(stat.icon, { className: 'h-12 w-12 text-primary' })
              ),
              React.createElement('div', { className: 'text-3xl font-bold text-gray-900 mb-2' }, stat.value),
              React.createElement('div', { className: 'text-gray-600' }, stat.label)
            )
          )
        )
      )
    ),

    // Featured Campaigns
    React.createElement('section', { className: 'py-16 bg-gray-50' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'text-center mb-12' },
          React.createElement('h2', { className: 'text-4xl font-bold text-gray-900 mb-4' }, 'Featured Campaigns'),
          React.createElement('p', { className: 'text-xl text-gray-600 max-w-3xl mx-auto' }, 
            'Discover impactful campaigns that are making a real difference in communities around the world.'
          )
        ),
        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8' },
          featuredCampaigns.map(campaign => {
            const percentage = (campaign.raised / campaign.goal) * 100;
            return React.createElement('div', { key: campaign.id, className: 'card hover:shadow-xl transition-all duration-300' },
              React.createElement('img', {
                src: campaign.image,
                alt: campaign.title,
                className: 'w-full h-48 object-cover rounded-lg mb-4'
              }),
              React.createElement('div', { className: 'mb-2' },
                React.createElement('span', { className: 'inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium' }, 
                  campaign.category
                )
              ),
              React.createElement('h3', { className: 'text-xl font-semibold text-gray-900 mb-2' }, campaign.title),
              React.createElement('p', { className: 'text-gray-600 mb-4' }, campaign.description),
              React.createElement('div', { className: 'mb-4' },
                React.createElement('div', { className: 'flex justify-between items-center mb-2' },
                  React.createElement('span', { className: 'text-sm font-medium text-gray-700' }, 
                    `$${campaign.raised.toLocaleString()}`
                  ),
                  React.createElement('span', { className: 'text-sm text-gray-500' }, 
                    `Goal: $${campaign.goal.toLocaleString()}`
                  )
                ),
                React.createElement('div', { className: 'w-full bg-gray-200 rounded-full h-3' },
                  React.createElement('div', {
                    className: 'h-3 rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-500',
                    style: { width: `${percentage}%` }
                  })
                ),
                React.createElement('div', { className: 'mt-2 text-right' },
                  React.createElement('span', { className: 'text-sm font-semibold text-primary' }, 
                    `${percentage.toFixed(1)}% funded`
                  )
                )
              ),
              React.createElement(Link, {
                to: `/campaign/${campaign.id}`,
                className: 'btn-primary w-full text-center'
              }, 'Learn More')
            );
          })
        )
      )
    ),

    // How It Works
    React.createElement('section', { className: 'py-16 bg-white' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'text-center mb-12' },
          React.createElement('h2', { className: 'text-4xl font-bold text-gray-900 mb-4' }, 'How It Works'),
          React.createElement('p', { className: 'text-xl text-gray-600 max-w-3xl mx-auto' }, 
            'Making a difference is simple with our transparent donation platform.'
          )
        ),
        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-8' },
          [
            { icon: Target, title: 'Find a Cause', description: 'Browse campaigns and find causes that resonate with your values and passion.' },
            { icon: Heart, title: 'Make a Donation', description: 'Donate securely with our trusted payment system. Every dollar goes directly to the cause.' },
            { icon: Award, title: 'Track Your Impact', description: 'See real-time updates on how your donations are making a difference in the world.' }
          ].map((step, index) =>
            React.createElement('div', { key: index, className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-6' },
                React.createElement('div', { className: 'bg-primary/10 p-4 rounded-full' },
                  React.createElement(step.icon, { className: 'h-12 w-12 text-primary' })
                )
              ),
              React.createElement('h3', { className: 'text-2xl font-semibold text-gray-900 mb-4' }, step.title),
              React.createElement('p', { className: 'text-gray-600 text-lg' }, step.description)
            )
          )
        )
      )
    ),

    // Trust & Security
    React.createElement('section', { className: 'py-16 bg-gray-50' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'text-center mb-12' },
          React.createElement('h2', { className: 'text-4xl font-bold text-gray-900 mb-4' }, 'Trusted & Secure'),
          React.createElement('p', { className: 'text-xl text-gray-600 max-w-3xl mx-auto' }, 
            'Your donations are protected by industry-leading security and transparency measures.'
          )
        ),
        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8' },
          [
            { icon: Shield, title: 'Secure Payments', description: 'Bank-level encryption protects all transactions' },
            { icon: Users, title: 'Verified Campaigns', description: 'All campaigns are thoroughly vetted by our team' },
            { icon: TrendingUp, title: 'Real-time Tracking', description: 'See exactly how your money is being used' }
          ].map((feature, index) =>
            React.createElement('div', { key: index, className: 'card text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(feature.icon, { className: 'h-12 w-12 text-primary' })
              ),
              React.createElement('h3', { className: 'text-xl font-semibold text-gray-900 mb-3' }, feature.title),
              React.createElement('p', { className: 'text-gray-600' }, feature.description)
            )
          )
        )
      )
    ),

    // CTA Section
    React.createElement('section', { className: 'py-16 gradient-bg text-white' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center' },
        React.createElement('h2', { className: 'text-4xl font-bold mb-6' }, 'Ready to Make an Impact?'),
        React.createElement('p', { className: 'text-xl mb-8 max-w-2xl mx-auto opacity-90' }, 
          'Join thousands of donors who are already making a difference. Start your journey today.'
        ),
        React.createElement(Link, {
          to: '/register',
          className: 'bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 inline-block'
        }, 'Get Started Now')
      )
    ),

    React.createElement(Footer)
  );
};

export default Home;