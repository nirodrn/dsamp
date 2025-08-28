import React, { useState } from 'react';
import { Trophy, Medal, Award, Crown, TrendingUp, Users, Calendar } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import Card from '../../components/common/Card';
import LeaderboardChart from '../../components/charts/LeaderboardChart';

const DonorLeaderboard = () => {
  const [timeframe, setTimeframe] = useState('all-time');
  const [category, setCategory] = useState('total');

  const currentUser = {
    rank: 156,
    name: 'John Doe',
    amount: 2450,
    grade: 'Gold'
  };

  const topDonors = [
    {
      rank: 1,
      name: 'Sarah Johnson',
      amount: 25000,
      grade: 'Platinum',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?w=100&h=100&fit=crop&crop=face',
      campaigns: 45,
      joinDate: '2022-01-15'
    },
    {
      rank: 2,
      name: 'Michael Chen',
      amount: 18500,
      grade: 'Platinum',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=100&h=100&fit=crop&crop=face',
      campaigns: 32,
      joinDate: '2022-03-20'
    },
    {
      rank: 3,
      name: 'Emily Rodriguez',
      amount: 15200,
      grade: 'Platinum',
      avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?w=100&h=100&fit=crop&crop=face',
      campaigns: 28,
      joinDate: '2022-05-10'
    },
    {
      rank: 4,
      name: 'David Wilson',
      amount: 12800,
      grade: 'Gold',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?w=100&h=100&fit=crop&crop=face',
      campaigns: 24,
      joinDate: '2022-07-08'
    },
    {
      rank: 5,
      name: 'Lisa Thompson',
      amount: 11500,
      grade: 'Gold',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=100&h=100&fit=crop&crop=face',
      campaigns: 22,
      joinDate: '2022-09-12'
    }
  ];

  const nearbyDonors = [
    { rank: 154, name: 'Alex Kumar', amount: 2520, grade: 'Gold' },
    { rank: 155, name: 'Maria Garcia', amount: 2480, grade: 'Gold' },
    { rank: 156, name: 'John Doe (You)', amount: 2450, grade: 'Gold', isCurrentUser: true },
    { rank: 157, name: 'Robert Lee', amount: 2420, grade: 'Gold' },
    { rank: 158, name: 'Jennifer Park', amount: 2380, grade: 'Gold' }
  ];

  const gradeInfo = {
    Bronze: { min: 0, max: 999, color: 'text-orange-600', bgColor: 'bg-orange-50' },
    Silver: { min: 1000, max: 4999, color: 'text-gray-600', bgColor: 'bg-gray-50' },
    Gold: { min: 5000, max: 14999, color: 'text-yellow-600', bgColor: 'bg-yellow-50' },
    Platinum: { min: 15000, max: Infinity, color: 'text-purple-600', bgColor: 'bg-purple-50' }
  };

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return Crown;
      case 2: return Trophy;
      case 3: return Medal;
      default: return Award;
    }
  };

  const getRankColor = (rank) => {
    switch (rank) {
      case 1: return 'text-yellow-500';
      case 2: return 'text-gray-400';
      case 3: return 'text-orange-500';
      default: return 'text-gray-600';
    }
  };

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    React.createElement('div', { className: 'flex' },
      React.createElement(Sidebar),
      
      React.createElement('main', { className: 'flex-1 p-8' },
        React.createElement('div', { className: 'max-w-6xl mx-auto' },
          // Header
          React.createElement('div', { className: 'mb-8' },
            React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 'Donor Leaderboard'),
            React.createElement('p', { className: 'text-gray-600' }, 'See how you rank among our generous community of donors')
          ),

          // Filters
          React.createElement(Card, { className: 'mb-8' },
            React.createElement('div', { className: 'flex flex-wrap items-center gap-4' },
              React.createElement('div', { className: 'flex items-center space-x-2' },
                React.createElement('label', { className: 'text-sm font-medium text-gray-700' }, 'Timeframe:'),
                React.createElement('select', {
                  value: timeframe,
                  onChange: (e) => setTimeframe(e.target.value),
                  className: 'px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                },
                  React.createElement('option', { value: 'all-time' }, 'All Time'),
                  React.createElement('option', { value: 'this-year' }, 'This Year'),
                  React.createElement('option', { value: 'this-month' }, 'This Month')
                )
              ),
              React.createElement('div', { className: 'flex items-center space-x-2' },
                React.createElement('label', { className: 'text-sm font-medium text-gray-700' }, 'Category:'),
                React.createElement('select', {
                  value: category,
                  onChange: (e) => setCategory(e.target.value),
                  className: 'px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                },
                  React.createElement('option', { value: 'total' }, 'Total Donated'),
                  React.createElement('option', { value: 'campaigns' }, 'Campaigns Supported'),
                  React.createElement('option', { value: 'recent' }, 'Most Recent')
                )
              )
            )
          ),

          React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8' },
            // Your Rank Card
            React.createElement('div', { className: 'lg:col-span-1' },
              React.createElement(Card, { className: 'text-center' },
                React.createElement('div', { className: 'flex justify-center mb-4' },
                  React.createElement(Trophy, { className: 'h-12 w-12 text-primary' })
                ),
                React.createElement('h2', { className: 'text-xl font-semibold text-gray-900 mb-4' }, 'Your Rank'),
                React.createElement('div', { className: 'text-4xl font-bold text-primary mb-2' }, `#${currentUser.rank}`),
                React.createElement('div', { className: 'text-gray-600 mb-4' }, 'out of 2,847 donors'),
                React.createElement('div', { className: `inline-block px-4 py-2 rounded-full text-sm font-medium ${gradeInfo[currentUser.grade].color} ${gradeInfo[currentUser.grade].bgColor}` },
                  `${currentUser.grade} Donor`
                ),
                React.createElement('div', { className: 'mt-4 pt-4 border-t border-gray-100' },
                  React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, 
                    `$${currentUser.amount.toLocaleString()}`
                  ),
                  React.createElement('div', { className: 'text-gray-600' }, 'Total Donated')
                )
              )
            ),

            // Chart
            React.createElement('div', { className: 'lg:col-span-2' },
              React.createElement(Card, null,
                React.createElement(LeaderboardChart, { title: 'Top 5 Donors' })
              )
            )
          ),

          React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-8' },
            // Top Donors
            React.createElement(Card, null,
              React.createElement('h2', { className: 'text-xl font-semibold text-gray-900 mb-6' }, 'Top Donors'),
              React.createElement('div', { className: 'space-y-4' },
                topDonors.map(donor => {
                  const RankIcon = getRankIcon(donor.rank);
                  return React.createElement('div', {
                    key: donor.rank,
                    className: 'flex items-center space-x-4 p-4 bg-gray-50 rounded-lg'
                  },
                    React.createElement('div', { className: 'flex items-center justify-center w-12 h-12' },
                      React.createElement(RankIcon, {
                        className: `h-8 w-8 ${getRankColor(donor.rank)}`
                      })
                    ),
                    React.createElement('img', {
                      src: donor.avatar,
                      alt: donor.name,
                      className: 'w-12 h-12 rounded-full object-cover'
                    }),
                    React.createElement('div', { className: 'flex-1' },
                      React.createElement('div', { className: 'flex items-center justify-between' },
                        React.createElement('h3', { className: 'font-semibold text-gray-900' }, donor.name),
                        React.createElement('div', { className: 'text-right' },
                          React.createElement('div', { className: 'font-bold text-primary' }, 
                            `$${donor.amount.toLocaleString()}`
                          ),
                          React.createElement('div', { className: `text-xs ${gradeInfo[donor.grade].color}` }, 
                            donor.grade
                          )
                        )
                      ),
                      React.createElement('div', { className: 'flex items-center space-x-4 text-sm text-gray-600 mt-1' },
                        React.createElement('div', { className: 'flex items-center' },
                          React.createElement(Users, { className: 'h-4 w-4 mr-1' }),
                          `${donor.campaigns} campaigns`
                        ),
                        React.createElement('div', { className: 'flex items-center' },
                          React.createElement(Calendar, { className: 'h-4 w-4 mr-1' }),
                          `Since ${new Date(donor.joinDate).getFullYear()}`
                        )
                      )
                    )
                  );
                })
              )
            ),

            // Around Your Rank
            React.createElement(Card, null,
              React.createElement('h2', { className: 'text-xl font-semibold text-gray-900 mb-6' }, 'Around Your Rank'),
              React.createElement('div', { className: 'space-y-3' },
                nearbyDonors.map(donor =>
                  React.createElement('div', {
                    key: donor.rank,
                    className: `flex items-center justify-between p-3 rounded-lg ${
                      donor.isCurrentUser 
                        ? 'bg-primary/10 border-2 border-primary' 
                        : 'bg-gray-50'
                    }`
                  },
                    React.createElement('div', { className: 'flex items-center space-x-3' },
                      React.createElement('div', {
                        className: `w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                          donor.isCurrentUser 
                            ? 'bg-primary text-white' 
                            : 'bg-gray-200 text-gray-700'
                        }`
                      }, donor.rank),
                      React.createElement('div', null,
                        React.createElement('div', {
                          className: `font-medium ${
                            donor.isCurrentUser ? 'text-primary' : 'text-gray-900'
                          }`
                        }, donor.name),
                        React.createElement('div', { className: `text-xs ${gradeInfo[donor.grade].color}` }, 
                          `${donor.grade} Donor`
                        )
                      )
                    ),
                    React.createElement('div', { className: 'text-right' },
                      React.createElement('div', {
                        className: `font-semibold ${
                          donor.isCurrentUser ? 'text-primary' : 'text-gray-900'
                        }`
                      }, `$${donor.amount.toLocaleString()}`)
                    )
                  )
                )
              )
            )
          ),

          // Donor Grades Info
          React.createElement(Card, { className: 'mt-8' },
            React.createElement('h2', { className: 'text-xl font-semibold text-gray-900 mb-6' }, 'Donor Grades'),
            React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-4 gap-4' },
              Object.entries(gradeInfo).map(([grade, info]) =>
                React.createElement('div', {
                  key: grade,
                  className: `p-4 rounded-lg border-2 ${
                    currentUser.grade === grade 
                      ? 'border-primary bg-primary/5' 
                      : 'border-gray-200'
                  }`
                },
                  React.createElement('div', { className: `text-lg font-semibold ${info.color} mb-2` }, grade),
                  React.createElement('div', { className: 'text-sm text-gray-600' }, 
                    info.max === Infinity 
                      ? `$${info.min.toLocaleString()}+`
                      : `$${info.min.toLocaleString()} - $${info.max.toLocaleString()}`
                  ),
                  currentUser.grade === grade && React.createElement('div', { className: 'text-xs text-primary font-medium mt-2' }, 
                    'Your current grade'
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

export default DonorLeaderboard;