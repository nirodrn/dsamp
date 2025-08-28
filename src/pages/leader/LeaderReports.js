import React, { useState } from 'react';
import { Download, Calendar, TrendingUp, Users, Target, DollarSign, Filter } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import Card from '../../components/common/Card';
import DonationChart from '../../components/charts/DonationChart';
import ImpactChart from '../../components/charts/ImpactChart';

const LeaderReports = () => {
  const [dateRange, setDateRange] = useState('last-30-days');
  const [selectedCampaign, setSelectedCampaign] = useState('all');

  const campaigns = [
    { id: 'all', name: 'All Campaigns' },
    { id: 1, name: 'Clean Water for Rural Communities' },
    { id: 2, name: 'Education for All Children' },
    { id: 3, name: 'Medical Aid for Disaster Relief' }
  ];

  const stats = {
    totalRaised: 125000,
    totalDonors: 456,
    averageDonation: 274,
    campaignCount: 3,
    growthRate: 15.2,
    conversionRate: 8.5
  };

  const topPerformingCampaigns = [
    {
      name: 'Clean Water for Rural Communities',
      raised: 45000,
      goal: 75000,
      donors: 342,
      completion: 60
    },
    {
      name: 'Medical Aid for Disaster Relief',
      raised: 48000,
      goal: 60000,
      donors: 189,
      completion: 80
    },
    {
      name: 'Education for All Children',
      raised: 32000,
      goal: 50000,
      donors: 256,
      completion: 64
    }
  ];

  const donorInsights = [
    { segment: 'First-time Donors', count: 156, percentage: 34.2, avgDonation: 125 },
    { segment: 'Recurring Donors', count: 67, percentage: 14.7, avgDonation: 450 },
    { segment: 'Major Donors ($500+)', count: 23, percentage: 5.0, avgDonation: 1250 },
    { segment: 'Regular Donors', count: 210, percentage: 46.1, avgDonation: 275 }
  ];

  const monthlyTrends = [
    { month: 'Jul', donations: 15000, donors: 89 },
    { month: 'Aug', donations: 22000, donors: 134 },
    { month: 'Sep', donations: 28000, donors: 167 },
    { month: 'Oct', donations: 35000, donors: 201 },
    { month: 'Nov', donations: 45000, donors: 256 }
  ];

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    React.createElement('div', { className: 'flex' },
      React.createElement(Sidebar),
      
      React.createElement('main', { className: 'flex-1 p-8' },
        React.createElement('div', { className: 'max-w-7xl mx-auto' },
          // Header
          React.createElement('div', { className: 'flex items-center justify-between mb-8' },
            React.createElement('div', null,
              React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 'Campaign Reports'),
              React.createElement('p', { className: 'text-gray-600' }, 'Analyze your campaign performance and donor insights')
            ),
            React.createElement('button', { className: 'btn-primary flex items-center' },
              React.createElement(Download, { className: 'h-4 w-4 mr-2' }),
              'Export Report'
            )
          ),

          // Filters
          React.createElement(Card, { className: 'mb-8' },
            React.createElement('div', { className: 'flex flex-wrap items-center gap-4' },
              React.createElement('div', { className: 'flex items-center space-x-2' },
                React.createElement(Calendar, { className: 'h-5 w-5 text-gray-500' }),
                React.createElement('select', {
                  value: dateRange,
                  onChange: (e) => setDateRange(e.target.value),
                  className: 'px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                },
                  React.createElement('option', { value: 'last-7-days' }, 'Last 7 Days'),
                  React.createElement('option', { value: 'last-30-days' }, 'Last 30 Days'),
                  React.createElement('option', { value: 'last-3-months' }, 'Last 3 Months'),
                  React.createElement('option', { value: 'last-year' }, 'Last Year'),
                  React.createElement('option', { value: 'all-time' }, 'All Time')
                )
              ),
              React.createElement('div', { className: 'flex items-center space-x-2' },
                React.createElement(Filter, { className: 'h-5 w-5 text-gray-500' }),
                React.createElement('select', {
                  value: selectedCampaign,
                  onChange: (e) => setSelectedCampaign(e.target.value),
                  className: 'px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                },
                  campaigns.map(campaign =>
                    React.createElement('option', { key: campaign.id, value: campaign.id }, campaign.name)
                  )
                )
              )
            )
          ),

          // Key Metrics
          React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8' },
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(DollarSign, { className: 'h-12 w-12 text-primary' })
              ),
              React.createElement('div', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 
                `$${stats.totalRaised.toLocaleString()}`
              ),
              React.createElement('div', { className: 'text-gray-600 mb-2' }, 'Total Raised'),
              React.createElement('div', { className: 'text-green-600 text-sm' }, `+${stats.growthRate}% vs last period`)
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Users, { className: 'h-12 w-12 text-secondary' })
              ),
              React.createElement('div', { className: 'text-3xl font-bold text-gray-900 mb-2' }, stats.totalDonors),
              React.createElement('div', { className: 'text-gray-600 mb-2' }, 'Total Donors'),
              React.createElement('div', { className: 'text-blue-600 text-sm' }, '+23% new donors')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(TrendingUp, { className: 'h-12 w-12 text-accent' })
              ),
              React.createElement('div', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 
                `$${stats.averageDonation}`
              ),
              React.createElement('div', { className: 'text-gray-600 mb-2' }, 'Avg. Donation'),
              React.createElement('div', { className: 'text-green-600 text-sm' }, '+8% vs last period')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Target, { className: 'h-12 w-12 text-warning' })
              ),
              React.createElement('div', { className: 'text-3xl font-bold text-gray-900 mb-2' }, `${stats.conversionRate}%`),
              React.createElement('div', { className: 'text-gray-600 mb-2' }, 'Conversion Rate'),
              React.createElement('div', { className: 'text-green-600 text-sm' }, '+1.2% improvement')
            )
          ),

          React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8' },
            // Donation Trends
            React.createElement(Card, null,
              React.createElement(DonationChart, { 
                title: 'Donation Trends Over Time',
                data: monthlyTrends.map(item => ({ month: item.month, amount: item.donations }))
              })
            ),

            // Campaign Distribution
            React.createElement(Card, null,
              React.createElement(ImpactChart, { 
                title: 'Campaign Performance Distribution',
                data: [
                  { name: 'Clean Water', value: 36, color: '#4F46E5' },
                  { name: 'Medical Aid', value: 38, color: '#3B82F6' },
                  { name: 'Education', value: 26, color: '#10B981' }
                ]
              })
            )
          ),

          // Top Performing Campaigns
          React.createElement(Card, { className: 'mb-8' },
            React.createElement('h3', { className: 'text-xl font-semibold text-gray-900 mb-6' }, 'Campaign Performance'),
            React.createElement('div', { className: 'space-y-6' },
              topPerformingCampaigns.map((campaign, index) =>
                React.createElement('div', { key: index, className: 'border border-gray-200 rounded-lg p-6' },
                  React.createElement('div', { className: 'flex items-center justify-between mb-4' },
                    React.createElement('h4', { className: 'text-lg font-semibold text-gray-900' }, campaign.name),
                    React.createElement('span', { className: 'text-2xl font-bold text-primary' }, 
                      `${campaign.completion}%`
                    )
                  ),
                  React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-4 mb-4' },
                    React.createElement('div', { className: 'text-center' },
                      React.createElement('div', { className: 'text-xl font-bold text-gray-900' }, 
                        `$${campaign.raised.toLocaleString()}`
                      ),
                      React.createElement('div', { className: 'text-gray-600 text-sm' }, 'Raised')
                    ),
                    React.createElement('div', { className: 'text-center' },
                      React.createElement('div', { className: 'text-xl font-bold text-gray-900' }, 
                        `$${campaign.goal.toLocaleString()}`
                      ),
                      React.createElement('div', { className: 'text-gray-600 text-sm' }, 'Goal')
                    ),
                    React.createElement('div', { className: 'text-center' },
                      React.createElement('div', { className: 'text-xl font-bold text-gray-900' }, campaign.donors),
                      React.createElement('div', { className: 'text-gray-600 text-sm' }, 'Donors')
                    )
                  ),
                  React.createElement('div', { className: 'w-full bg-gray-200 rounded-full h-3' },
                    React.createElement('div', {
                      className: 'h-3 rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-500',
                      style: { width: `${campaign.completion}%` }
                    })
                  )
                )
              )
            )
          ),

          // Donor Insights
          React.createElement(Card, null,
            React.createElement('h3', { className: 'text-xl font-semibold text-gray-900 mb-6' }, 'Donor Insights'),
            React.createElement('div', { className: 'overflow-x-auto' },
              React.createElement('table', { className: 'w-full' },
                React.createElement('thead', null,
                  React.createElement('tr', { className: 'border-b border-gray-200' },
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Donor Segment'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Count'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Percentage'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Avg. Donation')
                  )
                ),
                React.createElement('tbody', null,
                  donorInsights.map((insight, index) =>
                    React.createElement('tr', {
                      key: index,
                      className: 'border-b border-gray-100 hover:bg-gray-50 transition-colors'
                    },
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'font-medium text-gray-900' }, insight.segment)
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'text-gray-900' }, insight.count)
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'text-gray-900' }, `${insight.percentage}%`)
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'font-semibold text-primary' }, 
                          `$${insight.avgDonation}`
                        )
                      )
                    )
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

export default LeaderReports;