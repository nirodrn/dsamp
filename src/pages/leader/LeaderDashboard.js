import React from 'react';
import { BarChart3, Users, Target, TrendingUp, MessageCircle, Calendar, Plus, Eye } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import Card from '../../components/common/Card';
import ProgressBar from '../../components/common/ProgressBar';
import DonationChart from '../../components/charts/DonationChart';

const LeaderDashboard = () => {
  const leaderStats = {
    totalRaised: 125000,
    activeCampaigns: 3,
    totalDonors: 456,
    avgDonation: 275
  };

  const campaigns = [
    {
      id: 1,
      title: 'Clean Water for Rural Communities',
      raised: 45000,
      goal: 75000,
      donors: 342,
      daysLeft: 23,
      status: 'active'
    },
    {
      id: 2,
      title: 'Education for All Children',
      raised: 32000,
      goal: 50000,
      donors: 256,
      daysLeft: 45,
      status: 'active'
    },
    {
      id: 3,
      title: 'Medical Aid for Disaster Relief',
      raised: 48000,
      goal: 60000,
      donors: 189,
      daysLeft: 12,
      status: 'active'
    }
  ];

  const recentDonations = [
    { donor: 'John D.', amount: 250, campaign: 'Clean Water Project', time: '2 hours ago' },
    { donor: 'Sarah M.', amount: 100, campaign: 'Education Initiative', time: '4 hours ago' },
    { donor: 'Mike R.', amount: 500, campaign: 'Medical Aid', time: '6 hours ago' },
    { donor: 'Lisa K.', amount: 75, campaign: 'Clean Water Project', time: '8 hours ago' }
  ];

  const upcomingTasks = [
    { task: 'Post campaign update for Clean Water Project', due: 'Today', priority: 'high' },
    { task: 'Review donor thank you messages', due: 'Tomorrow', priority: 'medium' },
    { task: 'Prepare monthly report', due: 'This week', priority: 'low' },
    { task: 'Schedule donor appreciation event', due: 'Next week', priority: 'medium' }
  ];

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    React.createElement('div', { className: 'flex' },
      React.createElement(Sidebar),
      
      React.createElement('main', { className: 'flex-1 p-8' },
        React.createElement('div', { className: 'max-w-7xl mx-auto' },
          // Header
          React.createElement('div', { className: 'mb-8' },
            React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 'Campaign Leader Dashboard'),
            React.createElement('p', { className: 'text-gray-600' }, 'Manage your campaigns and track their progress')
          ),

          // Stats Cards
          React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8' },
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Target, { className: 'h-12 w-12 text-primary' })
              ),
              React.createElement('div', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 
                `$${leaderStats.totalRaised.toLocaleString()}`
              ),
              React.createElement('div', { className: 'text-gray-600' }, 'Total Raised'),
              React.createElement('div', { className: 'text-green-600 text-sm mt-2' }, '+12% this month')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(BarChart3, { className: 'h-12 w-12 text-secondary' })
              ),
              React.createElement('div', { className: 'text-3xl font-bold text-gray-900 mb-2' }, leaderStats.activeCampaigns),
              React.createElement('div', { className: 'text-gray-600' }, 'Active Campaigns'),
              React.createElement('div', { className: 'text-blue-600 text-sm mt-2' }, '1 ending soon')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Users, { className: 'h-12 w-12 text-accent' })
              ),
              React.createElement('div', { className: 'text-3xl font-bold text-gray-900 mb-2' }, leaderStats.totalDonors),
              React.createElement('div', { className: 'text-gray-600' }, 'Total Donors'),
              React.createElement('div', { className: 'text-green-600 text-sm mt-2' }, '+23 this week')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(TrendingUp, { className: 'h-12 w-12 text-warning' })
              ),
              React.createElement('div', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 
                `$${leaderStats.avgDonation}`
              ),
              React.createElement('div', { className: 'text-gray-600' }, 'Avg. Donation'),
              React.createElement('div', { className: 'text-green-600 text-sm mt-2' }, '+8% vs last month')
            )
          ),

          React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8' },
            // Donation Chart
            React.createElement(Card, null,
              React.createElement(DonationChart, { title: 'Campaign Performance' })
            ),

            // Recent Donations
            React.createElement(Card, null,
              React.createElement('h2', { className: 'text-xl font-semibold text-gray-900 mb-6' }, 'Recent Donations'),
              React.createElement('div', { className: 'space-y-4' },
                recentDonations.map((donation, index) =>
                  React.createElement('div', { key: index, className: 'flex items-center justify-between p-4 bg-gray-50 rounded-lg' },
                    React.createElement('div', null,
                      React.createElement('h3', { className: 'font-medium text-gray-900' }, donation.donor),
                      React.createElement('p', { className: 'text-sm text-gray-600' }, donation.campaign),
                      React.createElement('p', { className: 'text-xs text-gray-500' }, donation.time)
                    ),
                    React.createElement('div', { className: 'text-right' },
                      React.createElement('div', { className: 'font-semibold text-primary' }, `$${donation.amount}`),
                      React.createElement('button', { className: 'text-xs text-primary hover:text-primary/80' }, 'Thank')
                    )
                  )
                )
              )
            )
          ),

          // Active Campaigns
          React.createElement('div', { className: 'mb-8' },
            React.createElement('div', { className: 'flex items-center justify-between mb-6' },
              React.createElement('h2', { className: 'text-2xl font-bold text-gray-900' }, 'Your Active Campaigns'),
              React.createElement('button', { className: 'btn-primary flex items-center' },
                React.createElement(Plus, { className: 'h-4 w-4 mr-2' }),
                'New Campaign'
              )
            ),
            React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' },
              campaigns.map(campaign =>
                React.createElement(Card, { key: campaign.id },
                  React.createElement('div', { className: 'flex items-center justify-between mb-4' },
                    React.createElement('h3', { className: 'text-lg font-semibold text-gray-900' }, campaign.title),
                    React.createElement('span', { className: 'px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full' }, 
                      campaign.status
                    )
                  ),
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
                    React.createElement('div', null,
                      React.createElement('div', { className: 'font-medium' }, campaign.donors),
                      React.createElement('div', null, 'Donors')
                    ),
                    React.createElement('div', null,
                      React.createElement('div', { className: 'font-medium' }, `${campaign.daysLeft} days`),
                      React.createElement('div', null, 'Remaining')
                    )
                  ),
                  React.createElement('div', { className: 'flex space-x-2' },
                    React.createElement('button', { className: 'flex-1 btn-primary text-sm flex items-center justify-center' },
                      React.createElement(Eye, { className: 'h-4 w-4 mr-1' }),
                      'View'
                    ),
                    React.createElement('button', { className: 'flex-1 btn-secondary text-sm' }, 'Update')
                  )
                )
              )
            )
          ),

          React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-8' },
            // Upcoming Tasks
            React.createElement(Card, null,
              React.createElement('h2', { className: 'text-xl font-semibold text-gray-900 mb-6' }, 'Upcoming Tasks'),
              React.createElement('div', { className: 'space-y-4' },
                upcomingTasks.map((task, index) =>
                  React.createElement('div', { key: index, className: 'flex items-center justify-between p-4 border border-gray-200 rounded-lg' },
                    React.createElement('div', { className: 'flex-1' },
                      React.createElement('h3', { className: 'font-medium text-gray-900 mb-1' }, task.task),
                      React.createElement('p', { className: 'text-sm text-gray-600' }, `Due: ${task.due}`)
                    ),
                    React.createElement('span', {
                      className: `px-2 py-1 text-xs rounded-full ${
                        task.priority === 'high' ? 'bg-red-100 text-red-800' :
                        task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`
                    }, task.priority)
                  )
                )
              )
            ),

            // Quick Actions
            React.createElement(Card, null,
              React.createElement('h2', { className: 'text-xl font-semibold text-gray-900 mb-6' }, 'Quick Actions'),
              React.createElement('div', { className: 'grid grid-cols-2 gap-4' },
                [
                  { icon: MessageCircle, label: 'Send Update', color: 'bg-blue-500' },
                  { icon: Users, label: 'View Donors', color: 'bg-green-500' },
                  { icon: BarChart3, label: 'View Reports', color: 'bg-purple-500' },
                  { icon: Calendar, label: 'Schedule Event', color: 'bg-orange-500' }
                ].map((action, index) =>
                  React.createElement('button', {
                    key: index,
                    className: `${action.color} text-white p-4 rounded-lg hover:opacity-90 transition-opacity flex flex-col items-center`
                  },
                    React.createElement(action.icon, { className: 'h-6 w-6 mb-2' }),
                    React.createElement('span', { className: 'text-sm font-medium' }, action.label)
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

export default LeaderDashboard;