import React from 'react';
import { useParams } from 'react-router-dom';
import { Share2, Facebook, Twitter, Mail, MessageCircle, Copy, Check } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';

const ShareCampaign = () => {
  const { id } = useParams();
  const [copied, setCopied] = React.useState(false);

  // Mock campaign data
  const campaign = {
    id: 1,
    title: 'Clean Water for Rural Communities',
    description: 'Providing clean drinking water access to remote villages in developing regions.',
    image: 'https://images.pexels.com/photos/1125135/pexels-photo-1125135.jpeg?w=600&h=300&fit=crop',
    raised: 45000,
    goal: 75000,
    url: `${window.location.origin}/campaign/${id}`
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(campaign.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOptions = [
    {
      name: 'Facebook',
      icon: Facebook,
      color: 'bg-blue-600 hover:bg-blue-700',
      url: `https://facebook.com/sharer/sharer.php?u=${encodeURIComponent(campaign.url)}`
    },
    {
      name: 'Twitter',
      icon: Twitter,
      color: 'bg-sky-500 hover:bg-sky-600',
      url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(campaign.url)}&text=${encodeURIComponent(`Help support: ${campaign.title}`)}`
    },
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      color: 'bg-green-500 hover:bg-green-600',
      url: `https://wa.me/?text=${encodeURIComponent(`${campaign.title} - ${campaign.url}`)}`
    },
    {
      name: 'Email',
      icon: Mail,
      color: 'bg-gray-600 hover:bg-gray-700',
      url: `mailto:?subject=${encodeURIComponent(campaign.title)}&body=${encodeURIComponent(`Check out this campaign: ${campaign.url}`)}`
    }
  ];

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    // Header
    React.createElement('section', { className: 'gradient-bg text-white py-16' },
      React.createElement('div', { className: 'max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center' },
        React.createElement('div', { className: 'flex justify-center mb-6' },
          React.createElement(Share2, { className: 'h-16 w-16' })
        ),
        React.createElement('h1', { className: 'text-4xl md:text-5xl font-bold mb-4' }, 'Share This Campaign'),
        React.createElement('p', { className: 'text-xl opacity-90' }, 
          'Help spread the word and make a bigger impact together'
        )
      )
    ),

    // Campaign Preview
    React.createElement('section', { className: 'py-12' },
      React.createElement('div', { className: 'max-w-4xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'card mb-8' },
          React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-6' },
            React.createElement('img', {
              src: campaign.image,
              alt: campaign.title,
              className: 'w-full h-48 object-cover rounded-lg'
            }),
            React.createElement('div', null,
              React.createElement('h2', { className: 'text-2xl font-bold text-gray-900 mb-3' }, campaign.title),
              React.createElement('p', { className: 'text-gray-600 mb-4' }, campaign.description),
              React.createElement('div', { className: 'flex justify-between items-center' },
                React.createElement('div', null,
                  React.createElement('div', { className: 'text-2xl font-bold text-primary' }, 
                    `$${campaign.raised.toLocaleString()}`
                  ),
                  React.createElement('div', { className: 'text-gray-600' }, 
                    `of $${campaign.goal.toLocaleString()} goal`
                  )
                ),
                React.createElement('div', { className: 'text-right' },
                  React.createElement('div', { className: 'text-lg font-semibold text-green-600' }, 
                    `${Math.round((campaign.raised / campaign.goal) * 100)}%`
                  ),
                  React.createElement('div', { className: 'text-gray-600' }, 'funded')
                )
              )
            )
          )
        ),

        // Share Options
        React.createElement('div', { className: 'card' },
          React.createElement('h3', { className: 'text-2xl font-bold text-gray-900 mb-6 text-center' }, 
            'Choose how to share'
          ),
          React.createElement('div', { className: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8' },
            shareOptions.map((option, index) =>
              React.createElement('a', {
                key: index,
                href: option.url,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: `${option.color} text-white p-4 rounded-lg text-center transition-colors hover:shadow-lg`
              },
                React.createElement(option.icon, { className: 'h-8 w-8 mx-auto mb-2' }),
                React.createElement('div', { className: 'font-medium' }, option.name)
              )
            )
          ),

          // Copy Link
          React.createElement('div', { className: 'border-t pt-6' },
            React.createElement('h4', { className: 'text-lg font-semibold text-gray-900 mb-4' }, 
              'Or copy the link'
            ),
            React.createElement('div', { className: 'flex gap-2' },
              React.createElement('input', {
                type: 'text',
                value: campaign.url,
                readOnly: true,
                className: 'flex-1 px-4 py-3 border border-gray-300 rounded-lg bg-gray-50'
              }),
              React.createElement('button', {
                onClick: handleCopyLink,
                className: `px-6 py-3 rounded-lg font-medium transition-colors ${
                  copied 
                    ? 'bg-green-500 text-white' 
                    : 'bg-primary text-white hover:bg-primary/90'
                }`
              },
                copied 
                  ? React.createElement(Check, { className: 'h-5 w-5' })
                  : React.createElement(Copy, { className: 'h-5 w-5' })
              )
            ),
            copied && React.createElement('p', { className: 'text-green-600 text-sm mt-2' }, 
              'Link copied to clipboard!'
            )
          )
        ),

        // Impact Message
        React.createElement('div', { className: 'card bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20' },
          React.createElement('div', { className: 'text-center' },
            React.createElement('h3', { className: 'text-xl font-bold text-gray-900 mb-3' }, 
              'Every Share Makes a Difference'
            ),
            React.createElement('p', { className: 'text-gray-600' }, 
              'When you share this campaign, you help us reach more people who care about making a positive impact. Together, we can achieve our goal and create lasting change.'
            )
          )
        )
      )
    ),

    React.createElement(Footer)
  );
};

export default ShareCampaign;