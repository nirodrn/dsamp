import React, { useState } from 'react';
import { Calendar, Download, Filter, Search, Heart, TrendingUp, Receipt } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import Card from '../../components/common/Card';
import DonationChart from '../../components/charts/DonationChart';

const DonorHistory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateRange, setDateRange] = useState('all');

  const donations = [
    {
      id: 'TXN-001',
      campaign: 'Clean Water for Rural Communities',
      amount: 100,
      date: '2024-11-20',
      status: 'completed',
      recurring: false,
      receiptUrl: '#',
      campaignId: 1
    },
    {
      id: 'TXN-002',
      campaign: 'Education for All Children',
      amount: 250,
      date: '2024-11-15',
      status: 'completed',
      recurring: true,
      receiptUrl: '#',
      campaignId: 2
    },
    {
      id: 'TXN-003',
      campaign: 'Medical Aid for Disaster Relief',
      amount: 75,
      date: '2024-11-10',
      status: 'completed',
      recurring: false,
      receiptUrl: '#',
      campaignId: 3
    },
    {
      id: 'TXN-004',
      campaign: 'Save the Rainforest',
      amount: 150,
      date: '2024-11-05',
      status: 'completed',
      recurring: false,
      receiptUrl: '#',
      campaignId: 4
    },
    {
      id: 'TXN-005',
      campaign: 'Education for All Children',
      amount: 250,
      date: '2024-10-15',
      status: 'completed',
      recurring: true,
      receiptUrl: '#',
      campaignId: 2
    },
    {
      id: 'TXN-006',
      campaign: 'Clean Water for Rural Communities',
      amount: 200,
      date: '2024-10-08',
      status: 'completed',
      recurring: false,
      receiptUrl: '#',
      campaignId: 1
    },
    {
      id: 'TXN-007',
      campaign: 'Animal Shelter Support',
      amount: 50,
      date: '2024-09-25',
      status: 'completed',
      recurring: false,
      receiptUrl: '#',
      campaignId: 6
    },
    {
      id: 'TXN-008',
      campaign: 'Education for All Children',
      amount: 250,
      date: '2024-09-15',
      status: 'completed',
      recurring: true,
      receiptUrl: '#',
      campaignId: 2
    }
  ];

  const stats = {
    totalDonated: donations.reduce((sum, donation) => sum + donation.amount, 0),
    totalDonations: donations.length,
    averageDonation: Math.round(donations.reduce((sum, donation) => sum + donation.amount, 0) / donations.length),
    recurringDonations: donations.filter(d => d.recurring).length
  };

  const filteredDonations = donations.filter(donation => {
    const matchesSearch = donation.campaign.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         donation.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || donation.status === statusFilter;
    
    let matchesDate = true;
    if (dateRange !== 'all') {
      const donationDate = new Date(donation.date);
      const now = new Date();
      
      switch (dateRange) {
        case 'this-month':
          matchesDate = donationDate.getMonth() === now.getMonth() && 
                       donationDate.getFullYear() === now.getFullYear();
          break;
        case 'last-3-months':
          const threeMonthsAgo = new Date();
          threeMonthsAgo.setMonth(now.getMonth() - 3);
          matchesDate = donationDate >= threeMonthsAgo;
          break;
        case 'this-year':
          matchesDate = donationDate.getFullYear() === now.getFullYear();
          break;
      }
    }
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-50';
      case 'pending': return 'text-yellow-600 bg-yellow-50';
      case 'failed': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    React.createElement('div', { className: 'flex' },
      React.createElement(Sidebar),
      
      React.createElement('main', { className: 'flex-1 p-8' },
        React.createElement('div', { className: 'max-w-6xl mx-auto' },
          // Header
          React.createElement('div', { className: 'flex items-center justify-between mb-8' },
            React.createElement('div', null,
              React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 'Donation History'),
              React.createElement('p', { className: 'text-gray-600' }, 'Track all your contributions and their impact')
            ),
            React.createElement('button', {
              className: 'flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors'
            },
              React.createElement(Download, { className: 'h-4 w-4 mr-2' }),
              'Export History'
            )
          ),

          // Stats Cards
          React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-4 gap-6 mb-8' },
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Heart, { className: 'h-10 w-10 text-primary' })
              ),
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, 
                `$${stats.totalDonated.toLocaleString()}`
              ),
              React.createElement('div', { className: 'text-gray-600' }, 'Total Donated')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Receipt, { className: 'h-10 w-10 text-secondary' })
              ),
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, stats.totalDonations),
              React.createElement('div', { className: 'text-gray-600' }, 'Total Donations')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(TrendingUp, { className: 'h-10 w-10 text-accent' })
              ),
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, 
                `$${stats.averageDonation}`
              ),
              React.createElement('div', { className: 'text-gray-600' }, 'Average Donation')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Calendar, { className: 'h-10 w-10 text-warning' })
              ),
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, stats.recurringDonations),
              React.createElement('div', { className: 'text-gray-600' }, 'Recurring')
            )
          ),

          // Chart
          React.createElement(Card, { className: 'mb-8' },
            React.createElement(DonationChart, { title: 'Your Donation Trend' })
          ),

          // Filters
          React.createElement(Card, { className: 'mb-6' },
            React.createElement('div', { className: 'flex flex-wrap items-center gap-4' },
              React.createElement('div', { className: 'flex-1 min-w-64' },
                React.createElement('div', { className: 'relative' },
                  React.createElement(Search, { className: 'absolute left-3 top-3 h-5 w-5 text-gray-400' }),
                  React.createElement('input', {
                    type: 'text',
                    placeholder: 'Search campaigns or transaction IDs...',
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
                  React.createElement('option', { value: 'completed' }, 'Completed'),
                  React.createElement('option', { value: 'pending' }, 'Pending'),
                  React.createElement('option', { value: 'failed' }, 'Failed')
                )
              ),
              React.createElement('select', {
                value: dateRange,
                onChange: (e) => setDateRange(e.target.value),
                className: 'px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
              },
                React.createElement('option', { value: 'all' }, 'All Time'),
                React.createElement('option', { value: 'this-month' }, 'This Month'),
                React.createElement('option', { value: 'last-3-months' }, 'Last 3 Months'),
                React.createElement('option', { value: 'this-year' }, 'This Year')
              )
            )
          ),

          // Donations Table
          React.createElement(Card, null,
            React.createElement('div', { className: 'overflow-x-auto' },
              React.createElement('table', { className: 'w-full' },
                React.createElement('thead', null,
                  React.createElement('tr', { className: 'border-b border-gray-200' },
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Date'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Campaign'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Amount'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Status'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Type'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Actions')
                  )
                ),
                React.createElement('tbody', null,
                  filteredDonations.length === 0 ? React.createElement('tr', null,
                    React.createElement('td', { colSpan: 6, className: 'text-center py-12 text-gray-500' },
                      'No donations found matching your criteria'
                    )
                  ) : filteredDonations.map(donation =>
                    React.createElement('tr', {
                      key: donation.id,
                      className: 'border-b border-gray-100 hover:bg-gray-50 transition-colors'
                    },
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'text-gray-900' }, 
                          new Date(donation.date).toLocaleDateString()
                        ),
                        React.createElement('div', { className: 'text-sm text-gray-500' }, donation.id)
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'font-medium text-gray-900' }, donation.campaign)
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'font-semibold text-primary' }, 
                          `$${donation.amount.toLocaleString()}`
                        )
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('span', {
                          className: `inline-block px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(donation.status)}`
                        }, donation.status)
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('span', {
                          className: `inline-block px-2 py-1 rounded-full text-xs font-medium ${
                            donation.recurring 
                              ? 'text-blue-600 bg-blue-50' 
                              : 'text-gray-600 bg-gray-50'
                          }`
                        }, donation.recurring ? 'Recurring' : 'One-time')
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'flex space-x-2' },
                          React.createElement('a', {
                            href: donation.receiptUrl,
                            className: 'text-primary hover:text-primary/80 text-sm font-medium'
                          }, 'Receipt'),
                          React.createElement('a', {
                            href: `/campaign/${donation.campaignId}`,
                            className: 'text-gray-600 hover:text-gray-800 text-sm font-medium'
                          }, 'View Campaign')
                        )
                      )
                    )
                  )
                )
              )
            ),
            
            // Pagination (mock)
            filteredDonations.length > 0 && React.createElement('div', { className: 'flex items-center justify-between mt-6 pt-6 border-t border-gray-200' },
              React.createElement('div', { className: 'text-sm text-gray-600' },
                `Showing ${filteredDonations.length} of ${donations.length} donations`
              ),
              React.createElement('div', { className: 'flex space-x-2' },
                React.createElement('button', {
                  className: 'px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors'
                }, 'Previous'),
                React.createElement('button', {
                  className: 'px-3 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors'
                }, '1'),
                React.createElement('button', {
                  className: 'px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors'
                }, 'Next')
              )
            )
          )
        )
      )
    )
  );
};

export default DonorHistory;