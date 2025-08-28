import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Filter, Download, Mail, Heart, Calendar, DollarSign } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import Card from '../../components/common/Card';

const DonorList = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('amount');

  // Mock campaign data
  const campaign = {
    id: 1,
    title: 'Clean Water for Rural Communities'
  };

  const donors = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@email.com',
      totalDonated: 500,
      donationCount: 3,
      firstDonation: '2024-10-15',
      lastDonation: '2024-11-20',
      isRecurring: true,
      message: 'Great cause! Happy to support.',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=100&h=100&fit=crop&crop=face'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      totalDonated: 750,
      donationCount: 2,
      firstDonation: '2024-10-20',
      lastDonation: '2024-11-18',
      isRecurring: false,
      message: 'Keep up the excellent work!',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?w=100&h=100&fit=crop&crop=face'
    },
    {
      id: 3,
      name: 'Michael Chen',
      email: 'mike.chen@email.com',
      totalDonated: 250,
      donationCount: 1,
      firstDonation: '2024-11-10',
      lastDonation: '2024-11-10',
      isRecurring: false,
      message: '',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?w=100&h=100&fit=crop&crop=face'
    },
    {
      id: 4,
      name: 'Emily Rodriguez',
      email: 'emily.r@email.com',
      totalDonated: 1000,
      donationCount: 4,
      firstDonation: '2024-10-05',
      lastDonation: '2024-11-15',
      isRecurring: true,
      message: 'Proud to be part of this initiative.',
      avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?w=100&h=100&fit=crop&crop=face'
    },
    {
      id: 5,
      name: 'David Wilson',
      email: 'david.w@email.com',
      totalDonated: 300,
      donationCount: 2,
      firstDonation: '2024-10-25',
      lastDonation: '2024-11-12',
      isRecurring: false,
      message: 'Thank you for making a difference.',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=100&h=100&fit=crop&crop=face'
    }
  ];

  const filteredDonors = donors.filter(donor =>
    donor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    donor.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedDonors = [...filteredDonors].sort((a, b) => {
    switch (sortBy) {
      case 'amount':
        return b.totalDonated - a.totalDonated;
      case 'recent':
        return new Date(b.lastDonation) - new Date(a.lastDonation);
      case 'name':
        return a.name.localeCompare(b.name);
      case 'frequency':
        return b.donationCount - a.donationCount;
      default:
        return 0;
    }
  });

  const stats = {
    totalDonors: donors.length,
    totalRaised: donors.reduce((sum, donor) => sum + donor.totalDonated, 0),
    averageDonation: Math.round(donors.reduce((sum, donor) => sum + donor.totalDonated, 0) / donors.length),
    recurringDonors: donors.filter(donor => donor.isRecurring).length
  };

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    React.createElement('div', { className: 'flex' },
      React.createElement(Sidebar),
      
      React.createElement('main', { className: 'flex-1 p-8' },
        React.createElement('div', { className: 'max-w-6xl mx-auto' },
          // Header
          React.createElement('div', { className: 'flex items-center justify-between mb-8' },
            React.createElement('div', { className: 'flex items-center' },
              React.createElement('button', {
                onClick: () => navigate(-1),
                className: 'mr-4 p-2 text-gray-600 hover:text-gray-800 transition-colors'
              },
                React.createElement(ArrowLeft, { className: 'h-5 w-5' })
              ),
              React.createElement('div', null,
                React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 'Campaign Donors'),
                React.createElement('p', { className: 'text-gray-600' }, campaign.title)
              )
            ),
            React.createElement('button', { className: 'btn-primary flex items-center' },
              React.createElement(Download, { className: 'h-4 w-4 mr-2' }),
              'Export List'
            )
          ),

          // Stats Cards
          React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-4 gap-6 mb-8' },
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Heart, { className: 'h-10 w-10 text-primary' })
              ),
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, stats.totalDonors),
              React.createElement('div', { className: 'text-gray-600' }, 'Total Donors')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(DollarSign, { className: 'h-10 w-10 text-green-600' })
              ),
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, 
                `$${stats.totalRaised.toLocaleString()}`
              ),
              React.createElement('div', { className: 'text-gray-600' }, 'Total Raised')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Calendar, { className: 'h-10 w-10 text-secondary' })
              ),
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, 
                `$${stats.averageDonation}`
              ),
              React.createElement('div', { className: 'text-gray-600' }, 'Avg. Donation')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Heart, { className: 'h-10 w-10 text-accent' })
              ),
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, stats.recurringDonors),
              React.createElement('div', { className: 'text-gray-600' }, 'Recurring')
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
                  value: sortBy,
                  onChange: (e) => setSortBy(e.target.value),
                  className: 'px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                },
                  React.createElement('option', { value: 'amount' }, 'Highest Amount'),
                  React.createElement('option', { value: 'recent' }, 'Most Recent'),
                  React.createElement('option', { value: 'name' }, 'Name A-Z'),
                  React.createElement('option', { value: 'frequency' }, 'Most Donations')
                )
              )
            )
          ),

          // Donors List
          React.createElement(Card, null,
            React.createElement('div', { className: 'space-y-4' },
              sortedDonors.map(donor =>
                React.createElement('div', { key: donor.id, className: 'flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors' },
                  React.createElement('img', {
                    src: donor.avatar,
                    alt: donor.name,
                    className: 'w-12 h-12 rounded-full object-cover'
                  }),
                  React.createElement('div', { className: 'flex-1' },
                    React.createElement('div', { className: 'flex items-center space-x-3 mb-1' },
                      React.createElement('h3', { className: 'font-semibold text-gray-900' }, donor.name),
                      donor.isRecurring && React.createElement('span', { className: 'px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full' }, 'Recurring')
                    ),
                    React.createElement('p', { className: 'text-sm text-gray-600 mb-2' }, donor.email),
                    donor.message && React.createElement('p', { className: 'text-sm text-gray-500 italic' }, `"${donor.message}"`)
                  ),
                  React.createElement('div', { className: 'text-center' },
                    React.createElement('div', { className: 'text-lg font-bold text-primary' }, `$${donor.totalDonated}`),
                    React.createElement('div', { className: 'text-xs text-gray-500' }, `${donor.donationCount} donation${donor.donationCount !== 1 ? 's' : ''}`)
                  ),
                  React.createElement('div', { className: 'text-center text-sm text-gray-500' },
                    React.createElement('div', null, 'Last donation'),
                    React.createElement('div', null, new Date(donor.lastDonation).toLocaleDateString())
                  ),
                  React.createElement('div', { className: 'flex space-x-2' },
                    React.createElement('button', { className: 'p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors' },
                      React.createElement(Mail, { className: 'h-4 w-4' })
                    ),
                    React.createElement('button', { className: 'p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors' },
                      React.createElement(Heart, { className: 'h-4 w-4' })
                    )
                  )
                )
              )
            ),

            // Pagination
            sortedDonors.length > 0 && React.createElement('div', { className: 'flex items-center justify-between mt-6 pt-6 border-t border-gray-200' },
              React.createElement('div', { className: 'text-sm text-gray-600' },
                `Showing ${sortedDonors.length} of ${donors.length} donors`
              ),
              React.createElement('div', { className: 'flex space-x-2' },
                React.createElement('button', { className: 'px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors' }, 'Previous'),
                React.createElement('button', { className: 'px-3 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors' }, '1'),
                React.createElement('button', { className: 'px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors' }, 'Next')
              )
            )
          ),

          // No Results
          sortedDonors.length === 0 && React.createElement(Card, { className: 'text-center py-12' },
            React.createElement('div', { className: 'flex justify-center mb-4' },
              React.createElement(Heart, { className: 'h-12 w-12 text-gray-400' })
            ),
            React.createElement('h3', { className: 'text-lg font-medium text-gray-900 mb-2' }, 'No donors found'),
            React.createElement('p', { className: 'text-gray-600' }, 'Try adjusting your search criteria or check back later for new donors.')
          )
        )
      )
    )
  );
};

export default DonorList;