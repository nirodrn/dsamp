import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { CheckCircle, Heart, Share2, Download, Facebook, Twitter, Mail } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';

const DonationConfirmation = () => {
  const location = useLocation();
  const { campaign, amount, isRecurring } = location.state || {};

  // Mock data if no state is passed
  const donationData = {
    campaign: campaign || {
      title: 'Clean Water for Rural Communities',
      leader: 'Water for All Foundation'
    },
    amount: amount || '100',
    isRecurring: isRecurring || false,
    transactionId: 'TXN-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
    date: new Date().toLocaleDateString(),
    processingFee: (parseFloat(amount || 100) * 0.029).toFixed(2),
    total: (parseFloat(amount || 100) * 1.029).toFixed(2)
  };

  const shareUrl = `${window.location.origin}/campaign/${campaign?.id || 1}`;
  const shareText = `I just donated $${donationData.amount} to "${donationData.campaign.title}". Join me in making a difference!`;

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    // Success Header
    React.createElement('section', { className: 'gradient-bg text-white py-20' },
      React.createElement('div', { className: 'max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center' },
        React.createElement('div', { className: 'flex justify-center mb-6' },
          React.createElement(CheckCircle, { className: 'h-20 w-20 text-green-400' })
        ),
        React.createElement('h1', { className: 'text-4xl md:text-5xl font-bold mb-4' }, 'Thank You!'),
        React.createElement('p', { className: 'text-xl md:text-2xl mb-6 opacity-90' }, 
          'Your donation has been successfully processed'
        ),
        React.createElement('div', { className: 'bg-white/10 backdrop-blur-sm rounded-lg p-6 max-w-md mx-auto' },
          React.createElement('div', { className: 'text-3xl font-bold mb-2' }, `$${donationData.amount}`),
          React.createElement('div', { className: 'opacity-90' }, 
            `donated to ${donationData.campaign.title}`
          ),
          donationData.isRecurring && React.createElement('div', { className: 'text-sm opacity-80 mt-2' }, 
            'Monthly recurring donation'
          )
        )
      )
    ),

    // Confirmation Details
    React.createElement('section', { className: 'py-12' },
      React.createElement('div', { className: 'max-w-4xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-8' },
          
          // Receipt Details
          React.createElement('div', { className: 'card' },
            React.createElement('div', { className: 'flex items-center justify-between mb-6' },
              React.createElement('h2', { className: 'text-2xl font-bold text-gray-900' }, 'Donation Receipt'),
              React.createElement('button', { className: 'flex items-center text-primary hover:text-primary/80 transition-colors' },
                React.createElement(Download, { className: 'h-5 w-5 mr-2' }),
                'Download PDF'
              )
            ),
            React.createElement('div', { className: 'space-y-4' },
              React.createElement('div', { className: 'flex justify-between py-2 border-b border-gray-100' },
                React.createElement('span', { className: 'text-gray-600' }, 'Transaction ID'),
                React.createElement('span', { className: 'font-medium' }, donationData.transactionId)
              ),
              React.createElement('div', { className: 'flex justify-between py-2 border-b border-gray-100' },
                React.createElement('span', { className: 'text-gray-600' }, 'Date'),
                React.createElement('span', { className: 'font-medium' }, donationData.date)
              ),
              React.createElement('div', { className: 'flex justify-between py-2 border-b border-gray-100' },
                React.createElement('span', { className: 'text-gray-600' }, 'Campaign'),
                React.createElement('span', { className: 'font-medium' }, donationData.campaign.title)
              ),
              React.createElement('div', { className: 'flex justify-between py-2 border-b border-gray-100' },
                React.createElement('span', { className: 'text-gray-600' }, 'Organization'),
                React.createElement('span', { className: 'font-medium' }, donationData.campaign.leader)
              ),
              React.createElement('div', { className: 'flex justify-between py-2 border-b border-gray-100' },
                React.createElement('span', { className: 'text-gray-600' }, 'Donation Amount'),
                React.createElement('span', { className: 'font-medium' }, `$${donationData.amount}`)
              ),
              React.createElement('div', { className: 'flex justify-between py-2 border-b border-gray-100' },
                React.createElement('span', { className: 'text-gray-600' }, 'Processing Fee'),
                React.createElement('span', { className: 'font-medium' }, `$${donationData.processingFee}`)
              ),
              React.createElement('div', { className: 'flex justify-between py-3 text-lg font-bold border-t-2 border-gray-200' },
                React.createElement('span', null, 'Total Charged'),
                React.createElement('span', { className: 'text-primary' }, `$${donationData.total}`)
              ),
              donationData.isRecurring && React.createElement('div', { className: 'bg-blue-50 p-4 rounded-lg' },
                React.createElement('p', { className: 'text-blue-800 font-medium' }, 'Recurring Donation'),
                React.createElement('p', { className: 'text-blue-700 text-sm mt-1' }, 
                  'This amount will be charged monthly. You can cancel anytime from your donor dashboard.'
                )
              )
            )
          ),

          // Next Steps
          React.createElement('div', { className: 'space-y-6' },
            React.createElement('div', { className: 'card' },
              React.createElement('h3', { className: 'text-xl font-bold text-gray-900 mb-4' }, 'What Happens Next?'),
              React.createElement('div', { className: 'space-y-4' },
                React.createElement('div', { className: 'flex items-start' },
                  React.createElement('div', { className: 'w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1' }, '1'),
                  React.createElement('div', null,
                    React.createElement('h4', { className: 'font-semibold text-gray-900' }, 'Confirmation Email'),
                    React.createElement('p', { className: 'text-gray-600 text-sm' }, 'You\'ll receive a detailed receipt via email within 5 minutes.')
                  )
                ),
                React.createElement('div', { className: 'flex items-start' },
                  React.createElement('div', { className: 'w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1' }, '2'),
                  React.createElement('div', null,
                    React.createElement('h4', { className: 'font-semibold text-gray-900' }, 'Fund Transfer'),
                    React.createElement('p', { className: 'text-gray-600 text-sm' }, 'Your donation will be transferred to the campaign within 2-3 business days.')
                  )
                ),
                React.createElement('div', { className: 'flex items-start' },
                  React.createElement('div', { className: 'w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1' }, '3'),
                  React.createElement('div', null,
                    React.createElement('h4', { className: 'font-semibold text-gray-900' }, 'Impact Updates'),
                    React.createElement('p', { className: 'text-gray-600 text-sm' }, 'You\'ll receive regular updates on how your donation is making a difference.')
                  )
                )
              )
            ),

            React.createElement('div', { className: 'card' },
              React.createElement('h3', { className: 'text-xl font-bold text-gray-900 mb-4' }, 'Share Your Impact'),
              React.createElement('p', { className: 'text-gray-600 mb-4' }, 
                'Help us reach more people by sharing this campaign with your network.'
              ),
              React.createElement('div', { className: 'flex space-x-3' },
                React.createElement('a', {
                  href: `https://facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  className: 'flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center'
                },
                  React.createElement(Facebook, { className: 'h-5 w-5 mr-2' }),
                  'Facebook'
                ),
                React.createElement('a', {
                  href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  className: 'flex-1 bg-sky-500 text-white py-2 px-4 rounded-lg hover:bg-sky-600 transition-colors flex items-center justify-center'
                },
                  React.createElement(Twitter, { className: 'h-5 w-5 mr-2' }),
                  'Twitter'
                )
              ),
              React.createElement('a', {
                href: `mailto:?subject=${encodeURIComponent(donationData.campaign.title)}&body=${encodeURIComponent(shareText + ' ' + shareUrl)}`,
                className: 'w-full mt-3 bg-gray-600 text-white py-2 px-4 rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center'
              },
                React.createElement(Mail, { className: 'h-5 w-5 mr-2' }),
                'Email'
              )
            )
          )
        ),

        // Action Buttons
        React.createElement('div', { className: 'mt-12 text-center' },
          React.createElement('div', { className: 'flex flex-col sm:flex-row gap-4 justify-center' },
            React.createElement(Link, {
              to: '/campaigns',
              className: 'btn-secondary'
            }, 'Explore More Campaigns'),
            React.createElement(Link, {
              to: '/donor/dashboard',
              className: 'btn-primary'
            },
              React.createElement(Heart, { className: 'h-5 w-5 mr-2' }),
              'View My Dashboard'
            )
          )
        )
      )
    ),

    React.createElement(Footer)
  );
};

export default DonationConfirmation;