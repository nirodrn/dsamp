import React, { useState } from 'react';
import { Plus, Search, Filter, Edit3, Eye, Trash2, CheckCircle, XCircle, Clock } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import Card from '../../components/common/Card';
import ProgressBar from '../../components/common/ProgressBar';

const AdminCampaignManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const campaigns = [
    {
      id: 1,
      title: 'Emergency Flood Relief',
      leader: 'Sarah Johnson',
      category: 'Disaster Relief',
      raised: 85000,
      goal: 100000,
      donors: 456,
      status: 'active',
      priority: 'high',
      createdDate: '2024-11-01',
      endDate: '2024-12-31',
      description: 'Providing immediate relief to flood-affected communities.'
    },
    {
      id: 2,
      title: 'School Building Project',
      leader: 'Michael Chen',
      category: 'Education',
      raised: 45000,
      goal: 75000,
      donors: 234,
      status: 'pending',
      priority: 'medium',
      createdDate: '2024-11-15',
      endDate: '2025-03-15',
      description: 'Building new classrooms for underprivileged children.'
    },
    {
      id: 3,
      title: 'Medical Equipment Fund',
      leader: 'Emily Rodriguez',
      category: 'Healthcare',
      raised: 32000,
      goal: 50000,
      donors: 189,
      status: 'active',
      priority: 'low',
      createdDate: '2024-10-20',
      endDate: '2025-01-20',
      description: 'Purchasing essential medical equipment for rural clinics.'
    },
    {
      id: 4,
      title: 'Clean Water Initiative',
      leader: 'David Wilson',
      category: 'Water & Sanitation',
      raised: 75000,
      goal: 75000,
      donors: 342,
      status: 'completed',
      priority: 'high',
      createdDate: '2024-08-01',
      endDate: '2024-11-01',
      description: 'Providing clean water access to remote villages.'
    },
    {
      id: 5,
      title: 'Environmental Conservation',
      leader: 'Lisa Thompson',
      category: 'Environment',
      raised: 15000,
      goal: 60000,
      donors: 98,
      status: 'rejected',
      priority: 'low',
      createdDate: '2024-11-10',
      endDate: '2025-05-10',
      description: 'Protecting endangered wildlife habitats.'
    }
  ];

  const categories = [
    'All Categories',
    'Education',
    'Healthcare',
    'Environment',
    'Disaster Relief',
    'Water & Sanitation',
    'Community Development'
  ];

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.leader.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || campaign.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || campaign.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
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

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return CheckCircle;
      case 'pending': return Clock;
      case 'completed': return CheckCircle;
      case 'rejected': return XCircle;
      default: return Clock;
    }
  };

  const stats = {
    total: campaigns.length,
    active: campaigns.filter(c => c.status === 'active').length,
    pending: campaigns.filter(c => c.status === 'pending').length,
    completed: campaigns.filter(c => c.status === 'completed').length
  };

  const handleApprove = (id) => {
    alert(`Campaign ${id} approved!`);
  };

  const handleReject = (id) => {
    alert(`Campaign ${id} rejected!`);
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
              React.createElement('p', { className: 'text-gray-600' }, 'Manage and oversee all platform campaigns')
            ),
            React.createElement('button', { className: 'btn-primary flex items-center' },
              React.createElement(Plus, { className: 'h-4 w-4 mr-2' }),
              'Create Campaign'
            )
          ),

          // Stats Cards
          React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-4 gap-6 mb-8' },
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, stats.total),
              React.createElement('div', { className: 'text-gray-600' }, 'Total Campaigns')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'text-2xl font-bold text-green-600 mb-1' }, stats.active),
              React.createElement('div', { className: 'text-gray-600' }, 'Active')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'text-2xl font-bold text-yellow-600 mb-1' }, stats.pending),
              React.createElement('div', { className: 'text-gray-600' }, 'Pending Approval')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'text-2xl font-bold text-blue-600 mb-1' }, stats.completed),
              React.createElement('div', { className: 'text-gray-600' }, 'Completed')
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
                    placeholder: 'Search campaigns or leaders...',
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
                  React.createElement('option', { value: 'pending' }, 'Pending'),
                  React.createElement('option', { value: 'completed' }, 'Completed'),
                  React.createElement('option', { value: 'rejected' }, 'Rejected')
                ),
                React.createElement('select', {
                  value: categoryFilter,
                  onChange: (e) => setCategoryFilter(e.target.value),
                  className: 'px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                },
                  categories.map((category, index) =>
                    React.createElement('option', { 
                      key: index, 
                      value: index === 0 ? 'all' : category 
                    }, category)
                  )
                )
              )
            )
          ),

          // Campaigns Table
          React.createElement(Card, null,
            React.createElement('div', { className: 'overflow-x-auto' },
              React.createElement('table', { className: 'w-full' },
                React.createElement('thead', null,
                  React.createElement('tr', { className: 'border-b border-gray-200' },
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Campaign'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Leader'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Progress'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Status'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Priority'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Actions')
                  )
                ),
                React.createElement('tbody', null,
                  filteredCampaigns.length === 0 ? React.createElement('tr', null,
                    React.createElement('td', { colSpan: 6, className: 'text-center py-12 text-gray-500' },
                      'No campaigns found matching your criteria'
                    )
                  ) : filteredCampaigns.map(campaign => {
                    const StatusIcon = getStatusIcon(campaign.status);
                    return React.createElement('tr', {
                      key: campaign.id,
                      className: 'border-b border-gray-100 hover:bg-gray-50 transition-colors'
                    },
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', null,
                          React.createElement('h3', { className: 'font-medium text-gray-900 mb-1' }, campaign.title),
                          React.createElement('p', { className: 'text-sm text-gray-600' }, campaign.category),
                          React.createElement('p', { className: 'text-xs text-gray-500 mt-1' }, 
                            `Created: ${new Date(campaign.createdDate).toLocaleDateString()}`
                          )
                        )
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'font-medium text-gray-900' }, campaign.leader)
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'w-32' },
                          React.createElement('div', { className: 'text-sm text-gray-600 mb-1' },
                            `$${campaign.raised.toLocaleString()} / $${campaign.goal.toLocaleString()}`
                          ),
                          React.createElement('div', { className: 'w-full bg-gray-200 rounded-full h-2' },
                            React.createElement('div', {
                              className: 'h-2 rounded-full bg-gradient-to-r from-primary to-secondary',
                              style: { width: `${Math.min((campaign.raised / campaign.goal) * 100, 100)}%` }
                            })
                          ),
                          React.createElement('div', { className: 'text-xs text-gray-500 mt-1' },
                            `${campaign.donors} donors`
                          )
                        )
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'flex items-center' },
                          React.createElement(StatusIcon, { className: 'h-4 w-4 mr-2 text-gray-400' }),
                          React.createElement('span', {
                            className: `px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(campaign.status)}`
                          }, campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1))
                        )
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('span', {
                          className: `text-sm font-medium ${getPriorityColor(campaign.priority)}`
                        }, campaign.priority.charAt(0).toUpperCase() + campaign.priority.slice(1))
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'flex space-x-2' },
                          React.createElement('button', { className: 'p-2 text-gray-600 hover:text-primary transition-colors' },
                            React.createElement(Eye, { className: 'h-4 w-4' })
                          ),
                          React.createElement('button', { className: 'p-2 text-gray-600 hover:text-primary transition-colors' },
                            React.createElement(Edit3, { className: 'h-4 w-4' })
                          ),
                          campaign.status === 'pending' && [
                            React.createElement('button', {
                              key: 'approve',
                              onClick: () => handleApprove(campaign.id),
                              className: 'p-2 text-green-600 hover:text-green-800 transition-colors'
                            },
                              React.createElement(CheckCircle, { className: 'h-4 w-4' })
                            ),
                            React.createElement('button', {
                              key: 'reject',
                              onClick: () => handleReject(campaign.id),
                              className: 'p-2 text-red-600 hover:text-red-800 transition-colors'
                            },
                              React.createElement(XCircle, { className: 'h-4 w-4' })
                            )
                          ],
                          React.createElement('button', { className: 'p-2 text-gray-600 hover:text-red-600 transition-colors' },
                            React.createElement(Trash2, { className: 'h-4 w-4' })
                          )
                        )
                      )
                    );
                  })
                )
              )
            ),

            // Pagination
            filteredCampaigns.length > 0 && React.createElement('div', { className: 'flex items-center justify-between mt-6 pt-6 border-t border-gray-200' },
              React.createElement('div', { className: 'text-sm text-gray-600' },
                `Showing ${filteredCampaigns.length} of ${campaigns.length} campaigns`
              ),
              React.createElement('div', { className: 'flex space-x-2' },
                React.createElement('button', { className: 'px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors' }, 'Previous'),
                React.createElement('button', { className: 'px-3 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors' }, '1'),
                React.createElement('button', { className: 'px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors' }, 'Next')
              )
            )
          )
        )
      )
    )
  );
};

export default AdminCampaignManagement;