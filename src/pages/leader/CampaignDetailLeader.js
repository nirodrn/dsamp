import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Edit3, Users, MessageCircle, Share2, Calendar, Target, TrendingUp, Plus } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import Card from '../../components/common/Card';
import ProgressBar from '../../components/common/ProgressBar';
import DonationChart from '../../components/charts/DonationChart';

const CampaignDetailLeader = () => {
  const { id } = useParams();

  // Mock campaign data
  const campaign = {
    id: 1,
    title: 'Clean Water for Rural Communities',
    description: 'Providing clean drinking water access to remote villages in developing regions.',
    raised: 45000,
    goal: 75000,
    donors: 342,
    daysLeft: 23,
    status: 'active',
    category: 'Water & Sanitation',
    createdDate: '2024-10-01',
    image: 'https://images.pexels.com/photos/1125135/pexels-photo-1125135.jpeg?w=600&h=300&fit=crop'
  };

  const recentDonations = [
    { id: 1, donor: 'John D.', amount: 250, date: '2024-11-20', message: 'Great cause!' },
    { id: 2, donor: 'Sarah M.', amount: 100, date: '2024-11-19', message: 'Happy to help' },
    { id: 3, donor: 'Mike R.', amount: 500, date: '2024-11-18', message: '' },
    { id: 4, donor: 'Lisa K.', amount: 75, date: '2024-11-17', message: 'Keep up the good work' },
    { id: 5, donor: 'David L.', amount: 200, date: '2024-11-16', message: 'Proud to support' }
  ];

  const updates = [
    {
      id: 1,
      title: 'First Well Completed!',
      content: 'We are thrilled to announce that our first well has been successfully completed.',
      date: '2024-11-15',
      views: 1250
    },
    {
      id: 2,
      title: 'Community Training Program',
      content: 'Local community members are being trained on well maintenance.',
      date: '2024-11-10',
      views: 890
    }
  ];

  const stats = {
    totalRaised: campaign.raised,
    totalDonors: campaign.donors,
    averageDonation: Math.round(campaign.raised / campaign.donors),
    completionRate: Math.round((campaign.raised / campaign.goal) * 100)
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
              React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 mb-2' }, campaign.title),
              React.createElement('p', { className: 'text-gray-600' }, `Campaign ID: ${campaign.id} • Created: ${new Date(campaign.createdDate).toLocaleDateString()}`)
            ),
            React.createElement('div', { className: 'flex space-x-3' },
              React.createElement('button', { className: 'btn-secondary flex items-center' },
                React.createElement(Share2, { className: 'h-4 w-4 mr-2' }),
                'Share'
              ),
              React.createElement('button', { className: 'btn-primary flex items-center' },
                React.createElement(Edit3, { className: 'h-4 w-4 mr-2' }),
                'Edit Campaign'
              )
            )
          ),

          // Campaign Image and Progress
          React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8' },
            React.createElement('div', { className: 'lg:col-span-2' },
              React.createElement(Card, null,
                React.createElement('img', {
                  src: campaign.image,
                  alt: campaign.title,
                  className: 'w-full h-64 object-cover rounded-lg mb-6'
                }),
                React.createElement('p', { className: 'text-gray-600 text-lg leading-relaxed' }, campaign.description)
              )
            ),
            React.createElement('div', null,
              React.createElement(Card, null,
                React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 mb-4' }, 'Campaign Progress'),
                React.createElement('div', { className: 'text-center mb-4' },
                  React.createElement('div', { className: 'text-3xl font-bold text-primary mb-2' }, 
                    `$${campaign.raised.toLocaleString()}`
                  ),
                  React.createElement('div', { className: 'text-gray-600' }, 
                    `of $${campaign.goal.toLocaleString()} goal`
                  )
                ),
                React.createElement(ProgressBar, {
                  current: campaign.raised,
                  target: campaign.goal,
                  showLabels: false,
                  showPercentage: true,
                  size: 'large'
                }),
                React.createElement('div', { className: 'grid grid-cols-2 gap-4 mt-6 text-center' },
                  React.createElement('div', null,
                    React.createElement('div', { className: 'text-xl font-bold text-gray-900' }, campaign.donors),
                    React.createElement('div', { className: 'text-gray-600 text-sm' }, 'Donors')
                  ),
                  React.createElement('div', null,
                    React.createElement('div', { className: 'text-xl font-bold text-gray-900' }, campaign.daysLeft),
                    React.createElement('div', { className: 'text-gray-600 text-sm' }, 'Days Left')
                  )
                )
              )
            )
          ),

          // Stats Cards
          React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-4 gap-6 mb-8' },
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Target, { className: 'h-10 w-10 text-primary' })
              ),
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, 
                `$${stats.totalRaised.toLocaleString()}`
              ),
              React.createElement('div', { className: 'text-gray-600' }, 'Total Raised')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Users, { className: 'h-10 w-10 text-secondary' })
              ),
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, stats.totalDonors),
              React.createElement('div', { className: 'text-gray-600' }, 'Total Donors')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(TrendingUp, { className: 'h-10 w-10 text-accent' })
              ),
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, 
                `$${stats.averageDonation}`
              ),
              React.createElement('div', { className: 'text-gray-600' }, 'Avg. Donation')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Calendar, { className: 'h-10 w-10 text-warning' })
              ),
              React.createElement('div', { className: 'text-2xl font-bold text-gray-900 mb-1' }, `${stats.completionRate}%`),
              React.createElement('div', { className: 'text-gray-600' }, 'Complete')
            )
          ),

          React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8' },
            // Donation Chart
            React.createElement(Card, null,
              React.createElement(DonationChart, { title: 'Donation Progress Over Time' })
            ),

            // Recent Donations
            React.createElement(Card, null,
              React.createElement('div', { className: 'flex items-center justify-between mb-6' },
                React.createElement('h3', { className: 'text-lg font-semibold text-gray-900' }, 'Recent Donations'),
                React.createElement(Link, {
                  to: `/leader/donors/${campaign.id}`,
                  className: 'text-primary hover:text-primary/80 font-medium'
                }, 'View All →')
              ),
              React.createElement('div', { className: 'space-y-4' },
                recentDonations.slice(0, 5).map(donation =>
                  React.createElement('div', { key: donation.id, className: 'flex items-center justify-between p-3 bg-gray-50 rounded-lg' },
                    React.createElement('div', null,
                      React.createElement('h4', { className: 'font-medium text-gray-900' }, donation.donor),
                      React.createElement('p', { className: 'text-sm text-gray-600' }, 
                        new Date(donation.date).toLocaleDateString()
                      ),
                      donation.message && React.createElement('p', { className: 'text-xs text-gray-500 italic' }, 
                        `"${donation.message}"`
                      )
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

          // Campaign Updates
          React.createElement(Card, null,
            React.createElement('div', { className: 'flex items-center justify-between mb-6' },
              React.createElement('h3', { className: 'text-lg font-semibold text-gray-900' }, 'Campaign Updates'),
              React.createElement(Link, {
                to: `/leader/updates/${campaign.id}`,
                className: 'btn-primary flex items-center'
              },
                React.createElement(Plus, { className: 'h-4 w-4 mr-2' }),
                'Add Update'
              )
            ),
            React.createElement('div', { className: 'space-y-6' },
              updates.map(update =>
                React.createElement('div', { key: update.id, className: 'border-l-4 border-primary pl-6 pb-6' },
                  React.createElement('div', { className: 'flex items-center justify-between mb-3' },
                    React.createElement('h4', { className: 'text-lg font-semibold text-gray-900' }, update.title),
                    React.createElement('div', { className: 'text-sm text-gray-500' },
                      React.createElement('span', null, new Date(update.date).toLocaleDateString()),
                      React.createElement('span', { className: 'ml-4' }, `${update.views} views`)
                    )
                  ),
                  React.createElement('p', { className: 'text-gray-600' }, update.content),
                  React.createElement('div', { className: 'mt-3 flex space-x-3' },
                    React.createElement('button', { className: 'text-primary hover:text-primary/80 text-sm font-medium' }, 'Edit'),
                    React.createElement('button', { className: 'text-gray-600 hover:text-gray-800 text-sm font-medium' }, 'View Details')
                  )
                )
              )
            )
          ),

          // Quick Actions
          React.createElement(Card, null,
            React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 mb-6' }, 'Quick Actions'),
            React.createElement('div', { className: 'grid grid-cols-2 md:grid-cols-4 gap-4' },
              [
                { icon: MessageCircle, label: 'Send Update', color: 'bg-blue-500', link: `/leader/updates/${campaign.id}` },
                { icon: Users, label: 'View Donors', color: 'bg-green-500', link: `/leader/donors/${campaign.id}` },
                { icon: Share2, label: 'Share Campaign', color: 'bg-purple-500', link: `/share/${campaign.id}` },
                { icon: Edit3, label: 'Edit Details', color: 'bg-orange-500', link: '#' }
              ].map((action, index) =>
                React.createElement(Link, {
                  key: index,
                  to: action.link,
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
  );
};

export default CampaignDetailLeader;