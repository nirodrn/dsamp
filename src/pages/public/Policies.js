import React from 'react';
import { Shield, FileText, Eye, Lock, UserCheck, AlertTriangle } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';

const Policies = () => {
  const sections = [
    {
      icon: Shield,
      title: 'Privacy Policy',
      content: [
        'We collect personal information when you register, donate, or interact with our platform.',
        'Your data is encrypted and stored securely using industry-standard protocols.',
        'We never share your personal information with third parties without consent.',
        'You can request deletion of your data at any time by contacting support.'
      ]
    },
    {
      icon: FileText,
      title: 'Terms of Service',
      content: [
        'Users must be 18+ to create accounts and make donations.',
        'All donations are final and non-refundable unless campaign is fraudulent.',
        'Campaign leaders must provide accurate information about their causes.',
        'We reserve the right to suspend accounts for violations of these terms.'
      ]
    },
    {
      icon: Eye,
      title: 'Transparency Policy',
      content: [
        'All campaigns undergo thorough verification before approval.',
        'Donation tracking is available in real-time for all contributors.',
        'Campaign leaders must provide regular updates on fund usage.',
        'Financial reports are published quarterly for public review.'
      ]
    },
    {
      icon: Lock,
      title: 'Security Policy',
      content: [
        'All payments are processed through secure, PCI-compliant systems.',
        'Two-factor authentication is available for enhanced account security.',
        'Regular security audits are conducted by third-party firms.',
        'Suspicious activities are monitored and flagged automatically.'
      ]
    },
    {
      icon: UserCheck,
      title: 'User Rights',
      content: [
        'Users have the right to access all their personal data.',
        'Account deletion requests are processed within 30 days.',
        'Users can opt-out of marketing communications at any time.',
        'Donation history remains available for tax purposes even after account deletion.'
      ]
    },
    {
      icon: AlertTriangle,
      title: 'Dispute Resolution',
      content: [
        'Report issues through our support system within 30 days.',
        'Disputes are reviewed by our trust and safety team.',
        'Mediation services are available for campaign-related conflicts.',
        'Legal action is available as a last resort for unresolved disputes.'
      ]
    }
  ];

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    // Hero Section
    React.createElement('section', { className: 'gradient-bg text-white py-20' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'text-center' },
          React.createElement('h1', { className: 'text-5xl md:text-6xl font-bold mb-6' }, 'Policies & Terms'),
          React.createElement('p', { className: 'text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90' }, 
            'Your privacy and security are our top priorities. Learn about our policies and your rights as a user.'
          )
        )
      )
    ),

    // Last Updated
    React.createElement('section', { className: 'py-8 bg-white border-b' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'text-center text-gray-600' },
          React.createElement('p', null, 'Last updated: December 1, 2024')
        )
      )
    ),

    // Policy Sections
    React.createElement('section', { className: 'py-16' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-8' },
          sections.map((section, index) =>
            React.createElement('div', { key: index, className: 'card' },
              React.createElement('div', { className: 'flex items-center mb-6' },
                React.createElement('div', { className: 'bg-primary/10 p-3 rounded-lg mr-4' },
                  React.createElement(section.icon, { className: 'h-8 w-8 text-primary' })
                ),
                React.createElement('h2', { className: 'text-2xl font-semibold text-gray-900' }, section.title)
              ),
              React.createElement('ul', { className: 'space-y-3' },
                section.content.map((item, itemIndex) =>
                  React.createElement('li', { 
                    key: itemIndex,
                    className: 'flex items-start'
                  },
                    React.createElement('div', { className: 'w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0' }),
                    React.createElement('span', { className: 'text-gray-600 leading-relaxed' }, item)
                  )
                )
              )
            )
          )
        )
      )
    ),

    // Contact Section
    React.createElement('section', { className: 'py-16 bg-gray-50' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'text-center' },
          React.createElement('h2', { className: 'text-3xl font-bold text-gray-900 mb-4' }, 'Questions About Our Policies?'),
          React.createElement('p', { className: 'text-xl text-gray-600 mb-8' }, 
            'Our legal team is available to clarify any questions about these policies.'
          ),
          React.createElement('div', { className: 'flex flex-col sm:flex-row gap-4 justify-center' },
            React.createElement('a', {
              href: 'mailto:legal@charityconnect.com',
              className: 'btn-primary inline-block'
            }, 'Contact Legal Team'),
            React.createElement('a', {
              href: '/help',
              className: 'btn-secondary inline-block'
            }, 'Visit Help Center')
          )
        )
      )
    ),

    React.createElement(Footer)
  );
};

export default Policies;