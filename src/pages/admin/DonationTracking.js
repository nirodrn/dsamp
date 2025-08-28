import React from 'react';
import { DollarSign, TrendingUp, Users, Calendar, Download, Filter, Search } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const donationData = [
  { month: 'Jan', amount: 12000, donors: 45 },
  { month: 'Feb', amount: 15000, donors: 52 },
  { month: 'Mar', amount: 18000, donors: 68 },
  { month: 'Apr', amount: 22000, donors: 75 },
  { month: 'May', amount: 25000, donors: 89 },
  { month: 'Jun', amount: 28000, donors: 95 }
];

const campaignDonations = [
  { name: 'Clean Water Initiative', amount: 45000, percentage: 35 },
  { name: 'Education for All', amount: 32000, percentage: 25 },
  { name: 'Healthcare Access', amount: 25000, percentage: 20 },
  { name: 'Food Security', amount: 18000, percentage: 14 },
  { name: 'Emergency Relief', amount: 8000, percentage: 6 }
];

const recentDonations = [
  { id: 1, donor: 'John Smith', campaign: 'Clean Water Initiative', amount: 500, date: '2024-01-15', status: 'Completed' },
  { id: 2, donor: 'Sarah Johnson', campaign: 'Education for All', amount: 250, date: '2024-01-15', status: 'Completed' },
  { id: 3, donor: 'Michael Brown', campaign: 'Healthcare Access', amount: 1000, date: '2024-01-14', status: 'Completed' },
  { id: 4, donor: 'Emily Davis', campaign: 'Food Security', amount: 150, date: '2024-01-14', status: 'Pending' },
  { id: 5, donor: 'David Wilson', campaign: 'Emergency Relief', amount: 750, date: '2024-01-13', status: 'Completed' }
];

const COLORS = ['#4F46E5', '#3B82F6', '#06B6D4', '#10B981', '#F59E0B'];

function DonationTracking() {
  return React.createElement('div', { className: 'min-h-screen bg-gray-50 p-6' },
    React.createElement('div', { className: 'max-w-7xl mx-auto' },
      // Header
      React.createElement('div', { className: 'mb-8' },
        React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 'Donation Tracking'),
        React.createElement('p', { className: 'text-gray-600' }, 'Monitor and analyze donation patterns across all campaigns')
      ),

      // Stats Cards
      React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8' },
        React.createElement('div', { className: 'bg-white rounded-lg shadow-md p-6' },
          React.createElement('div', { className: 'flex items-center justify-between' },
            React.createElement('div', null,
              React.createElement('p', { className: 'text-sm font-medium text-gray-600' }, 'Total Donations'),
              React.createElement('p', { className: 'text-2xl font-bold text-gray-900' }, '$128,000')
            ),
            React.createElement('div', { className: 'p-3 bg-blue-100 rounded-full' },
              React.createElement(DollarSign, { className: 'w-6 h-6 text-blue-600' })
            )
          ),
          React.createElement('div', { className: 'mt-4 flex items-center' },
            React.createElement(TrendingUp, { className: 'w-4 h-4 text-green-500 mr-1' }),
            React.createElement('span', { className: 'text-sm text-green-600' }, '+12% from last month')
          )
        ),

        React.createElement('div', { className: 'bg-white rounded-lg shadow-md p-6' },
          React.createElement('div', { className: 'flex items-center justify-between' },
            React.createElement('div', null,
              React.createElement('p', { className: 'text-sm font-medium text-gray-600' }, 'Total Donors'),
              React.createElement('p', { className: 'text-2xl font-bold text-gray-900' }, '324')
            ),
            React.createElement('div', { className: 'p-3 bg-green-100 rounded-full' },
              React.createElement(Users, { className: 'w-6 h-6 text-green-600' })
            )
          ),
          React.createElement('div', { className: 'mt-4 flex items-center' },
            React.createElement(TrendingUp, { className: 'w-4 h-4 text-green-500 mr-1' }),
            React.createElement('span', { className: 'text-sm text-green-600' }, '+8% from last month')
          )
        ),

        React.createElement('div', { className: 'bg-white rounded-lg shadow-md p-6' },
          React.createElement('div', { className: 'flex items-center justify-between' },
            React.createElement('div', null,
              React.createElement('p', { className: 'text-sm font-medium text-gray-600' }, 'Average Donation'),
              React.createElement('p', { className: 'text-2xl font-bold text-gray-900' }, '$395')
            ),
            React.createElement('div', { className: 'p-3 bg-purple-100 rounded-full' },
              React.createElement(TrendingUp, { className: 'w-6 h-6 text-purple-600' })
            )
          ),
          React.createElement('div', { className: 'mt-4 flex items-center' },
            React.createElement(TrendingUp, { className: 'w-4 h-4 text-green-500 mr-1' }),
            React.createElement('span', { className: 'text-sm text-green-600' }, '+5% from last month')
          )
        ),

        React.createElement('div', { className: 'bg-white rounded-lg shadow-md p-6' },
          React.createElement('div', { className: 'flex items-center justify-between' },
            React.createElement('div', null,
              React.createElement('p', { className: 'text-sm font-medium text-gray-600' }, 'This Month'),
              React.createElement('p', { className: 'text-2xl font-bold text-gray-900' }, '$28,000')
            ),
            React.createElement('div', { className: 'p-3 bg-orange-100 rounded-full' },
              React.createElement(Calendar, { className: 'w-6 h-6 text-orange-600' })
            )
          ),
          React.createElement('div', { className: 'mt-4 flex items-center' },
            React.createElement(TrendingUp, { className: 'w-4 h-4 text-green-500 mr-1' }),
            React.createElement('span', { className: 'text-sm text-green-600' }, '+15% from last month')
          )
        )
      ),

      // Charts Section
      React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8' },
        // Monthly Donations Chart
        React.createElement('div', { className: 'bg-white rounded-lg shadow-md p-6' },
          React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 mb-4' }, 'Monthly Donation Trends'),
          React.createElement('div', { className: 'h-80' },
            React.createElement(ResponsiveContainer, { width: '100%', height: '100%' },
              React.createElement(LineChart, { data: donationData },
                React.createElement(CartesianGrid, { strokeDasharray: '3 3' }),
                React.createElement(XAxis, { dataKey: 'month' }),
                React.createElement(YAxis, null),
                React.createElement(Tooltip, { formatter: (value, name) => [`$${value.toLocaleString()}`, name === 'amount' ? 'Amount' : 'Donors'] }),
                React.createElement(Line, { type: 'monotone', dataKey: 'amount', stroke: '#4F46E5', strokeWidth: 3 }),
                React.createElement(Line, { type: 'monotone', dataKey: 'donors', stroke: '#10B981', strokeWidth: 2 })
              )
            )
          )
        ),

        // Campaign Distribution Chart
        React.createElement('div', { className: 'bg-white rounded-lg shadow-md p-6' },
          React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 mb-4' }, 'Donations by Campaign'),
          React.createElement('div', { className: 'h-80' },
            React.createElement(ResponsiveContainer, { width: '100%', height: '100%' },
              React.createElement(PieChart, null,
                React.createElement(Pie, {
                  data: campaignDonations,
                  cx: '50%',
                  cy: '50%',
                  labelLine: false,
                  label: ({ name, percentage }) => `${name}: ${percentage}%`,
                  outerRadius: 80,
                  fill: '#8884d8',
                  dataKey: 'amount'
                },
                  campaignDonations.map((entry, index) =>
                    React.createElement(Cell, { key: `cell-${index}`, fill: COLORS[index % COLORS.length] })
                  )
                ),
                React.createElement(Tooltip, { formatter: (value) => [`$${value.toLocaleString()}`, 'Amount'] })
              )
            )
          )
        )
      ),

      // Recent Donations Table
      React.createElement('div', { className: 'bg-white rounded-lg shadow-md' },
        React.createElement('div', { className: 'p-6 border-b border-gray-200' },
          React.createElement('div', { className: 'flex flex-col sm:flex-row sm:items-center sm:justify-between' },
            React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 mb-4 sm:mb-0' }, 'Recent Donations'),
            React.createElement('div', { className: 'flex flex-col sm:flex-row gap-4' },
              React.createElement('div', { className: 'relative' },
                React.createElement(Search, { className: 'absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4' }),
                React.createElement('input', {
                  type: 'text',
                  placeholder: 'Search donations...',
                  className: 'pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
                })
              ),
              React.createElement('button', {
                className: 'flex items-center px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50'
              },
                React.createElement(Filter, { className: 'w-4 h-4 mr-2' }),
                'Filter'
              ),
              React.createElement('button', {
                className: 'flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700'
              },
                React.createElement(Download, { className: 'w-4 h-4 mr-2' }),
                'Export'
              )
            )
          )
        ),

        React.createElement('div', { className: 'overflow-x-auto' },
          React.createElement('table', { className: 'min-w-full divide-y divide-gray-200' },
            React.createElement('thead', { className: 'bg-gray-50' },
              React.createElement('tr', null,
                React.createElement('th', { className: 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider' }, 'Donor'),
                React.createElement('th', { className: 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider' }, 'Campaign'),
                React.createElement('th', { className: 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider' }, 'Amount'),
                React.createElement('th', { className: 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider' }, 'Date'),
                React.createElement('th', { className: 'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider' }, 'Status')
              )
            ),
            React.createElement('tbody', { className: 'bg-white divide-y divide-gray-200' },
              recentDonations.map(donation =>
                React.createElement('tr', { key: donation.id, className: 'hover:bg-gray-50' },
                  React.createElement('td', { className: 'px-6 py-4 whitespace-nowrap' },
                    React.createElement('div', { className: 'text-sm font-medium text-gray-900' }, donation.donor)
                  ),
                  React.createElement('td', { className: 'px-6 py-4 whitespace-nowrap' },
                    React.createElement('div', { className: 'text-sm text-gray-900' }, donation.campaign)
                  ),
                  React.createElement('td', { className: 'px-6 py-4 whitespace-nowrap' },
                    React.createElement('div', { className: 'text-sm font-semibold text-gray-900' }, `$${donation.amount}`)
                  ),
                  React.createElement('td', { className: 'px-6 py-4 whitespace-nowrap' },
                    React.createElement('div', { className: 'text-sm text-gray-500' }, donation.date)
                  ),
                  React.createElement('td', { className: 'px-6 py-4 whitespace-nowrap' },
                    React.createElement('span', {
                      className: `inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        donation.status === 'Completed' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`
                    }, donation.status)
                  )
                )
              )
            )
          )
        )
      )
    )
  );
}

export default DonationTracking;