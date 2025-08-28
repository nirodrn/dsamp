import React from 'react';
import { Users, Target, DollarSign, TrendingUp, Award, AlertTriangle, Plus, Eye } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import Card from '../../components/common/Card';
import DonationChart from '../../components/charts/DonationChart';
import ImpactChart from '../../components/charts/ImpactChart';

const AdminDashboard = () => {
  const adminStats = {
    totalDonations: 2500000,
    activeCampaigns: 45,
    totalDonors: 12500,
    successRate: 94.2,
    pendingApprovals: 8,
    monthlyGrowth: 18.5
  };

  const recentCampaigns = [
    {
      id: 1,
      title: 'Emergency Flood Relief',
      leader: 'Sarah Johnson',
      raised: 85000,
      goal: 100000,
      status: 'active',
      priority: 'high'
    },
    {
      id: 2,
      title: 'School Building Project',
      leader: 'Michael Chen',
      raised: 45000,
      goal: 75000,
      status: 'pending',
      priority: 'medium'
    },
    {
      id: 3,
      title: 'Medical Equipment Fund',
      leader: 'Emily Rodriguez',
      raised: 32000,
      goal: 50000,
      status: 'active',
      priority: 'low'
    }
  ];

  const topDonors = [
    { name: 'John Smith', amount: 15000, campaigns: 12, grade: 'Platinum' },
    { name: 'Sarah Wilson', amount: 12500, campaigns: 8, grade: 'Gold' },
    { name: 'Michael Brown', amount: 10200, campaigns: 15, grade: 'Gold' },
    { name: 'Lisa Davis', amount: 8900, campaigns: 6, grade: 'Silver' },
    { name: 'David Miller', amount: 7500, campaigns: 9, grade: 'Silver' }
  ];

  const systemAlerts = [
    { type: 'warning', message: '8 campaigns pending approval', action: 'Review Now' },
    { type: 'info', message: 'Monthly report ready for download', action: 'Download' },
    { type: 'success', message: '3 campaigns reached their goals this week', action: 'View Details' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    React.createElement('div', { className: 'flex' },
      React.createElement(Sidebar),
      
      React.createElement('main', { className: 'flex-1 p-8' },
        React.createElement('div', { className: 'max-w-7xl mx-auto' },
          // Header
          React.createElement('div', { className: 'mb-8' },
            React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 'Admin Dashboard'),
            React.createElement('p', { className: 'text-gray-600' }, 'Overview of platform performance and management tools')
          ),

          // System Alerts
          adminStats.pendingApprovals > 0 && React.createElement(Card, { className: 'mb-8 border-l-4 border-yellow-500 bg-yellow-50' },
            React.createElement('div', { className: 'flex items-center justify-between' },
              React.createElement('div', { className: 'flex items-center' },
                React.createElement(AlertTriangle, { className: 'h-6 w-6 text-yellow-600 mr-3' }),
                React.createElement('div', null,
                  React.createElement('h3', { className: 'font-semibold text-yellow-800' }, 'Action Required'),
                  React.createElement('p', { className: 'text-yellow-700' }, `${adminStats.pendingApprovals} campaigns are waiting for approval`)
                )
              ),
              React.createElement('button', { className: 'bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition-colors' }, 'Review Now')
            )
          ),

          // Key Metrics
          React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8' },
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(DollarSign, { className: 'h-12 w-12 text-primary' })
              ),
              React.createElement('div', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 
                `$${(adminStats.totalDonations / 1000000).toFixed(1)}M`
              ),
              React.createElement('div', { className: 'text-gray-600 mb-2' }, 'Total Donations'),
              React.createElement('div', { className: 'text-green-600 text-sm' }, `+${adminStats.monthlyGrowth}% this month`)
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Target, { className: 'h-12 w-12 text-secondary' })
              ),
              React.createElement('div', { className: 'text-3xl font-bold text-gray-900 mb-2' }, adminStats.activeCampaigns),
              React.createElement('div', { className: 'text-gray-600 mb-2' }, 'Active Campaigns'),
              React.createElement('div', { className: 'text-blue-600 text-sm' }, `${adminStats.pendingApprovals} pending approval`)
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Users, { className: 'h-12 w-12 text-accent' })
              ),
              React.createElement('div', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 
                `${(adminStats.totalDonors / 1000).toFixed(1)}K`
              ),
              React.createElement('div', { className: 'text-gray-600 mb-2' }, 'Total Donors'),
              React.createElement('div', { className: 'text-green-600 text-sm' }, '+1.2K this month')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Award, { className: 'h-12 w-12 text-warning' })
              ),
              React.createElement('div', { className: 'text-3xl font-bold text-gray-900 mb-2' }, `${adminStats.successRate}%`),
              React.createElement('div', { className: 'text-gray-600 mb-2' }, 'Success Rate'),
              React.createElement('div', { className: 'text-green-600 text-sm' }, '+2.1% improvement')
            )
          ),

          React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8' },
            // Platform Growth Chart
            React.createElement(Card, null,
              React.createElement(DonationChart, { title: 'Platform Growth Over Time' })
            ),

            // Category Distribution
            React.createElement(Card, null,
              React.createElement(ImpactChart, { title: 'Campaign Categories Distribution' })
            )
          ),

          React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8' },
            // Recent Campaigns
            React.createElement(Card, null,
              React.createElement('div', { className: 'flex items-center justify-between mb-6' },
                React.createElement('h3', { className: 'text-lg font-semibold text-gray-900' }, 'Recent Campaigns'),
                React.createElement('button', { className: 'btn-primary flex items-center text-sm' },
                  React.createElement(Plus, { className: 'h-4 w-4 mr-2' }),
                  'New Campaign'
                )
              ),
              React.createElement('div', { className: 'space-y-4' },
                recentCampaigns.map(campaign =>
                  React.createElement('div', { key: campaign.id, className: 'flex items-center justify-between p-4 border border-gray-200 rounded-lg' },
                    React.createElement('div', { className: 'flex-1' },
                      React.createElement('div', { className: 'flex items-center space-x-3 mb-2' },
                        React.createElement('h4', { className: 'font-medium text-gray-900' }, campaign.title),
                        React.createElement('span', {
                          className: `px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(campaign.status)}`
                        }, campaign.status),
                        React.createElement('span', {
                          className: `text-xs font-medium ${getPriorityColor(campaign.priority)}`
                        }, campaign.priority)
                      ),
                      React.createElement('p', { className: 'text-sm text-gray-600 mb-2' }, `Leader: ${campaign.leader}`),
                      React.createElement('div', { className: 'text-sm text-gray-500' },
                        `$${campaign.raised.toLocaleString()} / $${campaign.goal.toLocaleString()} (${Math.round((campaign.raised / campaign.goal) * 100)}%)`
                      )
                    ),
                    React.createElement('button', { className: 'p-2 text-gray-600 hover:text-primary transition-colors' },
                      React.createElement(Eye, { className: 'h-4 w-4' })
                    )
                  )
                )
              )
            ),

            // Top Donors
            React.createElement(Card, null,
              React.createElement('div', { className: 'flex items-center justify-between mb-6' },
                React.createElement('h3', { className: 'text-lg font-semibold text-gray-900' }, 'Top Donors'),
                React.createElement('button', { className: 'text-primary hover:text-primary/80 font-medium text-sm' }, 'View All →')
              ),
              React.createElement('div', { className: 'space-y-4' },
                topDonors.map((donor, index) =>
                  React.createElement('div', { key: index, className: 'flex items-center justify-between' },
                    React.createElement('div', { className: 'flex items-center space-x-3' },
                      React.createElement('div', { className: 'w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold' }, 
                        index + 1
                      ),
                      React.createElement('div', null,
                        React.createElement('h4', { className: 'font-medium text-gray-900' }, donor.name),
                        React.createElement('p', { className: 'text-sm text-gray-600' }, `${donor.campaigns} campaigns • ${donor.grade}`)
                      )
                    ),
                    React.createElement('div', { className: 'text-right' },
                      React.createElement('div', { className: 'font-semibold text-primary' }, `$${donor.amount.toLocaleString()}`)
                    )
                  )
                )
              )
            )
          ),

          // System Alerts
          React.createElement(Card, null,
            React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 mb-6' }, 'System Alerts'),
            React.createElement('div', { className: 'space-y-4' },
              systemAlerts.map((alert, index) =>
                React.createElement('div', {
                  key: index,
                  className: `flex items-center justify-between p-4 rounded-lg ${
                    alert.type === 'warning' ? 'bg-yellow-50 border border-yellow-200' :
                    alert.type === 'success' ? 'bg-green-50 border border-green-200' :
                    'bg-blue-50 border border-blue-200'
                  }`
                },
                  React.createElement('div', { className: 'flex items-center' },
                    React.createElement('div', {
                      className: `w-3 h-3 rounded-full mr-3 ${
                        alert.type === 'warning' ? 'bg-yellow-500' :
                        alert.type === 'success' ? 'bg-green-500' :
                        'bg-blue-500'
                      }`
                    }),
                    React.createElement('span', {
                      className: `font-medium ${
                        alert.type === 'warning' ? 'text-yellow-800' :
                        alert.type === 'success' ? 'text-green-800' :
                        'text-blue-800'
                      }`
                    }, alert.message)
                  ),
                  React.createElement('button', {
                    className: `px-3 py-1 rounded text-sm font-medium ${
                      alert.type === 'warning' ? 'bg-yellow-600 text-white hover:bg-yellow-700' :
                      alert.type === 'success' ? 'bg-green-600 text-white hover:bg-green-700' :
                      'bg-blue-600 text-white hover:bg-blue-700'
                    } transition-colors`
                  }, alert.action)
                )
              )
            )
          )
        )
      )
    )
  );
};

export default AdminDashboard;