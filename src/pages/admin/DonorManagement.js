import React, { useState } from 'react';
import { Search, Filter, Download, Mail, User, Award, TrendingUp, Users, Heart, Edit3, Eye, Ban } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import Card from '../../components/common/Card';

const DonorManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [gradeFilter, setGradeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const donors = [
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@email.com',
      totalDonated: 15000,
      donationCount: 25,
      grade: 'Platinum',
      status: 'active',
      joinDate: '2023-01-15',
      lastDonation: '2024-11-20',
      isRecurring: true,
      campaigns: 12,
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=100&h=100&fit=crop&crop=face'
    },
    {
      id: 2,
      name: 'Sarah Wilson',
      email: 'sarah.wilson@email.com',
      totalDonated: 12500,
      donationCount: 18,
      grade: 'Gold',
      status: 'active',
      joinDate: '2023-03-22',
      lastDonation: '2024-11-18',
      isRecurring: true,
      campaigns: 8,
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?w=100&h=100&fit=crop&crop=face'
    },
    {
      id: 3,
      name: 'Michael Brown',
      email: 'michael.brown@email.com',
      totalDonated: 8500,
      donationCount: 32,
      grade: 'Gold',
      status: 'active',
      joinDate: '2022-11-10',
      lastDonation: '2024-11-15',
      isRecurring: false,
      campaigns: 15,
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?w=100&h=100&fit=crop&crop=face'
    },
    {
      id: 4,
      name: 'Lisa Davis',
      email: 'lisa.davis@email.com',
      totalDonated: 6200,
      donationCount: 14,
      grade: 'Silver',
      status: 'inactive',
      joinDate: '2023-06-05',
      lastDonation: '2024-09-20',
      isRecurring: false,
      campaigns: 6,
      avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?w=100&h=100&fit=crop&crop=face'
    },
    {
      id: 5,
      name: 'David Miller',
      email: 'david.miller@email.com',
      totalDonated: 3800,
      donationCount: 9,
      grade: 'Silver',
      status: 'active',
      joinDate: '2023-09-12',
      lastDonation: '2024-11-10',
      isRecurring: true,
      campaigns: 4,
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=100&h=100&fit=crop&crop=face'
    },
    {
      id: 6,
      name: 'Jennifer Park',
      email: 'jennifer.park@email.com',
      totalDonated: 2100,
      donationCount: 7,
      grade: 'Bronze',
      status: 'suspended',
      joinDate: '2024-02-18',
      lastDonation: '2024-10-05',
      isRecurring: false,
      campaigns: 3,
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?w=100&h=100&fit=crop&crop=face'
    }
  ];

  const filteredDonors = donors.filter(donor => {
    const matchesSearch = donor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         donor.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = gradeFilter === 'all' || donor.grade === gradeFilter;
    const matchesStatus = statusFilter === 'all' || donor.status === statusFilter;
    return matchesSearch && matchesGrade && matchesStatus;
  });

  const getGradeColor = (grade) => {
    switch (grade) {
      case 'Platinum': return 'text-purple-600 bg-purple-100';
      case 'Gold': return 'text-yellow-600 bg-yellow-100';
      case 'Silver': return 'text-gray-600 bg-gray-100';
      case 'Bronze': return 'text-orange-600 bg-orange-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'inactive': return 'text-yellow-600 bg-yellow-100';
      case 'suspended': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const stats = {
    totalDonors: donors.length,
    activeDonors: donors.filter(d => d.status === 'active').length,
    totalDonated: donors.reduce((sum, donor) => sum + donor.totalDonated, 0),
    recurringDonors: donors.filter(d => d.isRecurring).length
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
              React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 'Donor Management'),
              React.createElement('p', { className: 'text-gray-600' }, 'Manage and analyze donor relationships and engagement')
            ),
            React.createElement('button', { className: 'btn-primary flex items-center' },
              React.createElement(Download, { className: 'h-4 w-4 mr-2' }),
              'Export Donors'
            )
          ),

          // Stats Cards
          React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-4 gap-6 mb-8' },
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Users, { className: 'h-10 w-10 text-primary' })
              ),
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, stats.totalDonors),
              React.createElement('div', { className: 'text-gray-600' }, 'Total Donors')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(TrendingUp, { className: 'h-10 w-10 text-green-600' })
              ),
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, stats.activeDonors),
              React.createElement('div', { className: 'text-gray-600' }, 'Active Donors')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Heart, { className: 'h-10 w-10 text-red-600' })
              ),
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, 
                `$${stats.totalDonated.toLocaleString()}`
              ),
              React.createElement('div', { className: 'text-gray-600' }, 'Total Donated')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Award, { className: 'h-10 w-10 text-purple-600' })
              ),
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, stats.recurringDonors),
              React.createElement('div', { className: 'text-gray-600' }, 'Recurring Donors')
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
                    placeholder: 'Search donors...',
                    value: searchTerm,
                    onChange: (e) => setSearchTerm(e.target.value),
                    className: 'w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                  })
                )
              ),
              React.createElement('div', { className: 'flex items-center space-x-2' },
                React.createElement(Filter, { className: 'h-5 w-5 text-gray-500' }),
                React.createElement('select', {
                  value: gradeFilter,
                  onChange: (e) => setGradeFilter(e.target.value),
                  className: 'px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                },
                  React.createElement('option', { value: 'all' }, 'All Grades'),
                  React.createElement('option', { value: 'Platinum' }, 'Platinum'),
                  React.createElement('option', { value: 'Gold' }, 'Gold'),
                  React.createElement('option', { value: 'Silver' }, 'Silver'),
                  React.createElement('option', { value: 'Bronze' }, 'Bronze')
                ),
                React.createElement('select', {
                  value: statusFilter,
                  onChange: (e) => setStatusFilter(e.target.value),
                  className: 'px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                },
                  React.createElement('option', { value: 'all' }, 'All Status'),
                  React.createElement('option', { value: 'active' }, 'Active'),
                  React.createElement('option', { value: 'inactive' }, 'Inactive'),
                  React.createElement('option', { value: 'suspended' }, 'Suspended')
                )
              )
            )
          ),

          // Donors Table
          React.createElement(Card, null,
            React.createElement('div', { className: 'overflow-x-auto' },
              React.createElement('table', { className: 'w-full' },
                React.createElement('thead', null,
                  React.createElement('tr', { className: 'border-b border-gray-200' },
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Donor'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Total Donated'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Donations'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Grade'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Status'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Last Donation'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Actions')
                  )
                ),
                React.createElement('tbody', null,
                  filteredDonors.length === 0 ? React.createElement('tr', null,
                    React.createElement('td', { colSpan: 7, className: 'text-center py-12 text-gray-500' },
                      'No donors found matching your criteria'
                    )
                  ) : filteredDonors.map(donor =>
                    React.createElement('tr', {
                      key: donor.id,
                      className: 'border-b border-gray-100 hover:bg-gray-50 transition-colors'
                    },
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'flex items-center space-x-3' },
                          React.createElement('img', {
                            src: donor.avatar,
                            alt: donor.name,
                            className: 'w-10 h-10 rounded-full object-cover'
                          }),
                          React.createElement('div', null,
                            React.createElement('div', { className: 'font-medium text-gray-900' }, donor.name),
                            React.createElement('div', { className: 'text-sm text-gray-600' }, donor.email),
                            donor.isRecurring && React.createElement('div', { className: 'text-xs text-blue-600' }, 'Recurring Donor')
                          )
                        )
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'font-semibold text-primary' }, 
                          `$${donor.totalDonated.toLocaleString()}`
                        )
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'text-gray-900' }, donor.donationCount),
                        React.createElement('div', { className: 'text-sm text-gray-600' }, `${donor.campaigns} campaigns`)
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('span', {
                          className: `px-2 py-1 rounded-full text-xs font-medium ${getGradeColor(donor.grade)}`
                        }, donor.grade)
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('span', {
                          className: `px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(donor.status)}`
                        }, donor.status.charAt(0).toUpperCase() + donor.status.slice(1))
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'text-gray-900' }, 
                          new Date(donor.lastDonation).toLocaleDateString()
                        ),
                        React.createElement('div', { className: 'text-sm text-gray-600' }, 
                          `Joined ${new Date(donor.joinDate).toLocaleDateString()}`
                        )
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'flex space-x-2' },
                          React.createElement('button', { className: 'p-2 text-gray-600 hover:text-primary transition-colors' },
                            React.createElement(Eye, { className: 'h-4 w-4' })
                          ),
                          React.createElement('button', { className: 'p-2 text-gray-600 hover:text-primary transition-colors' },
                            React.createElement(Edit3, { className: 'h-4 w-4' })
                          ),
                          React.createElement('button', { className: 'p-2 text-gray-600 hover:text-blue-600 transition-colors' },
                            React.createElement(Mail, { className: 'h-4 w-4' })
                          ),
                          donor.status !== 'suspended' && React.createElement('button', { className: 'p-2 text-gray-600 hover:text-red-600 transition-colors' },
                            React.createElement(Ban, { className: 'h-4 w-4' })
                          )
                        )
                      )
                    )
                  )
                )
              )
            ),

            // Pagination
            filteredDonors.length > 0 && React.createElement('div', { className: 'flex items-center justify-between mt-6 pt-6 border-t border-gray-200' },
              React.createElement('div', { className: 'text-sm text-gray-600' },
                `Showing ${filteredDonors.length} of ${donors.length} donors`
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

export default DonorManagement;