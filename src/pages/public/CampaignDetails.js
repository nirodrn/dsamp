import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Share2, MapPin, Calendar, Users, Target, MessageCircle, Facebook, Twitter, Mail } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import ProgressBar from '../../components/common/ProgressBar';

const CampaignDetails = () => {
  const { id } = useParams();

  // Mock campaign data
  const campaign = {
    id: 1,
    title: 'Clean Water for Rural Communities',
    description: 'Providing clean drinking water access to remote villages in developing regions. This comprehensive project aims to build sustainable water infrastructure that will serve communities for generations to come.',
    longDescription: 'Access to clean water is a fundamental human right, yet millions of people worldwide still lack this basic necessity. Our project focuses on building wells, water purification systems, and distribution networks in rural communities that have been underserved for decades. Through partnerships with local organizations and community leaders, we ensure that every dollar donated goes directly toward creating lasting change.',
    raised: 45000,
    goal: 75000,
    image: 'https://images.pexels.com/photos/1125135/pexels-photo-1125135.jpeg?w=800&h=400&fit=crop',
    category: 'Water & Sanitation',
    location: 'Kenya',
    daysLeft: 23,
    donors: 342,
    leader: 'Water for All Foundation',
    leaderImage: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=100&h=100&fit=crop&crop=face',
    updates: [
      {
        id: 1,
        date: '2024-11-15',
        title: 'First Well Completed!',
        content: 'We are thrilled to announce that our first well has been successfully completed and is now providing clean water to over 200 families in the village of Kibera.',
        image: 'https://images.pexels.com/photos/1125135/pexels-photo-1125135.jpeg?w=400&h=250&fit=crop'
      },
      {
        id: 2,
        date: '2024-11-10',
        title: 'Community Training Program',
        content: 'Local community members are being trained on well maintenance and water quality testing to ensure long-term sustainability of the project.',
        image: 'https://images.pexels.com/photos/5088017/pexels-photo-5088017.jpeg?w=400&h=250&fit=crop'
      }
    ],
    gallery: [
      'https://images.pexels.com/photos/1125135/pexels-photo-1125135.jpeg?w=300&h=200&fit=crop',
      'https://images.pexels.com/photos/5088017/pexels-photo-5088017.jpeg?w=300&h=200&fit=crop',
      'https://images.pexels.com/photos/4033148/pexels-photo-4033148.jpeg?w=300&h=200&fit=crop',
      'https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?w=300&h=200&fit=crop'
    ]
  };

  const percentage = (campaign.raised / campaign.goal) * 100;

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    // Hero Section
    React.createElement('section', { className: 'relative' },
      React.createElement('img', {
        src: campaign.image,
        alt: campaign.title,
        className: 'w-full h-96 object-cover'
      }),
      React.createElement('div', { className: 'absolute inset-0 bg-black bg-opacity-40' }),
      React.createElement('div', { className: 'absolute bottom-0 left-0 right-0 p-8' },
        React.createElement('div', { className: 'max-w-7xl mx-auto' },
          React.createElement('div', { className: 'text-white' },
            React.createElement('span', { className: 'inline-block bg-primary px-3 py-1 rounded-full text-sm font-medium mb-4' }, 
              campaign.category
            ),
            React.createElement('h1', { className: 'text-4xl md:text-5xl font-bold mb-4' }, campaign.title),
            React.createElement('div', { className: 'flex items-center space-x-6 text-lg' },
              React.createElement('div', { className: 'flex items-center' },
                React.createElement(MapPin, { className: 'h-5 w-5 mr-2' }),
                React.createElement('span', null, campaign.location)
              ),
              React.createElement('div', { className: 'flex items-center' },
                React.createElement(Calendar, { className: 'h-5 w-5 mr-2' }),
                React.createElement('span', null, `${campaign.daysLeft} days left`)
              ),
              React.createElement('div', { className: 'flex items-center' },
                React.createElement(Users, { className: 'h-5 w-5 mr-2' }),
                React.createElement('span', null, `${campaign.donors} donors`)
              )
            )
          )
        )
      )
    ),

    // Main Content
    React.createElement('section', { className: 'py-12' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-3 gap-8' },
          
          // Left Column - Campaign Info
          React.createElement('div', { className: 'lg:col-span-2 space-y-8' },
            
            // Description
            React.createElement('div', { className: 'card' },
              React.createElement('h2', { className: 'text-2xl font-bold text-gray-900 mb-4' }, 'About This Campaign'),
              React.createElement('p', { className: 'text-gray-600 mb-4 text-lg leading-relaxed' }, campaign.description),
              React.createElement('p', { className: 'text-gray-600 leading-relaxed' }, campaign.longDescription)
            ),

            // Campaign Leader
            React.createElement('div', { className: 'card' },
              React.createElement('h2', { className: 'text-2xl font-bold text-gray-900 mb-4' }, 'Campaign Leader'),
              React.createElement('div', { className: 'flex items-center space-x-4' },
                React.createElement('img', {
                  src: campaign.leaderImage,
                  alt: campaign.leader,
                  className: 'w-16 h-16 rounded-full object-cover'
                }),
                React.createElement('div', null,
                  React.createElement('h3', { className: 'text-lg font-semibold text-gray-900' }, campaign.leader),
                  React.createElement('p', { className: 'text-gray-600' }, 'Verified Organization'),
                  React.createElement('button', { className: 'mt-2 flex items-center text-primary hover:text-primary/80 transition-colors' },
                    React.createElement(MessageCircle, { className: 'h-4 w-4 mr-1' }),
                    React.createElement('span', null, 'Contact Leader')
                  )
                )
              )
            ),

            // Updates
            React.createElement('div', { className: 'card' },
              React.createElement('h2', { className: 'text-2xl font-bold text-gray-900 mb-6' }, 'Campaign Updates'),
              React.createElement('div', { className: 'space-y-6' },
                campaign.updates.map(update =>
                  React.createElement('div', { key: update.id, className: 'border-l-4 border-primary pl-6 pb-6' },
                    React.createElement('div', { className: 'flex items-center justify-between mb-3' },
                      React.createElement('h3', { className: 'text-lg font-semibold text-gray-900' }, update.title),
                      React.createElement('span', { className: 'text-sm text-gray-500' }, 
                        new Date(update.date).toLocaleDateString()
                      )
                    ),
                    React.createElement('p', { className: 'text-gray-600 mb-4' }, update.content),
                    React.createElement('img', {
                      src: update.image,
                      alt: update.title,
                      className: 'w-full h-48 object-cover rounded-lg'
                    })
                  )
                )
              )
            ),

            // Gallery
            React.createElement('div', { className: 'card' },
              React.createElement('h2', { className: 'text-2xl font-bold text-gray-900 mb-6' }, 'Photo Gallery'),
              React.createElement('div', { className: 'grid grid-cols-2 md:grid-cols-4 gap-4' },
                campaign.gallery.map((image, index) =>
                  React.createElement('img', {
                    key: index,
                    src: image,
                    alt: `Gallery image ${index + 1}`,
                    className: 'w-full h-32 object-cover rounded-lg hover:opacity-80 transition-opacity cursor-pointer'
                  })
                )
              )
            )
          ),

          // Right Column - Donation Card
          React.createElement('div', { className: 'lg:col-span-1' },
            React.createElement('div', { className: 'card sticky top-8' },
              React.createElement('div', { className: 'text-center mb-6' },
                React.createElement('div', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 
                  `$${campaign.raised.toLocaleString()}`
                ),
                React.createElement('div', { className: 'text-gray-600' }, 
                  `raised of $${campaign.goal.toLocaleString()} goal`
                )
              ),

              React.createElement(ProgressBar, {
                current: campaign.raised,
                target: campaign.goal,
                showLabels: false,
                showPercentage: true,
                size: 'large'
              }),

              React.createElement('div', { className: 'grid grid-cols-2 gap-4 my-6 text-center' },
                React.createElement('div', null,
                  React.createElement('div', { className: 'text-2xl font-bold text-primary' }, campaign.donors),
                  React.createElement('div', { className: 'text-gray-600 text-sm' }, 'Donors')
                ),
                React.createElement('div', null,
                  React.createElement('div', { className: 'text-2xl font-bold text-primary' }, campaign.daysLeft),
                  React.createElement('div', { className: 'text-gray-600 text-sm' }, 'Days Left')
                )
              ),

              React.createElement(Link, {
                to: `/donate/${campaign.id}`,
                className: 'w-full btn-primary text-center block mb-4'
              }, 'Donate Now'),

              React.createElement('button', {
                className: 'w-full btn-secondary mb-6'
              },
                React.createElement(Heart, { className: 'h-5 w-5 mr-2' }),
                'Add to Favorites'
              ),

              React.createElement('div', { className: 'border-t pt-6' },
                React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 mb-4' }, 'Share This Campaign'),
                React.createElement('div', { className: 'flex space-x-3' },
                  React.createElement('button', { className: 'flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center' },
                    React.createElement(Facebook, { className: 'h-5 w-5 mr-2' }),
                    'Facebook'
                  ),
                  React.createElement('button', { className: 'flex-1 bg-sky-500 text-white py-2 px-4 rounded-lg hover:bg-sky-600 transition-colors flex items-center justify-center' },
                    React.createElement(Twitter, { className: 'h-5 w-5 mr-2' }),
                    'Twitter'
                  )
                ),
                React.createElement('button', { className: 'w-full mt-3 bg-gray-600 text-white py-2 px-4 rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center' },
                  React.createElement(Mail, { className: 'h-5 w-5 mr-2' }),
                  'Email'
                )
              )
            )
          )
        )
      )
    ),

    React.createElement(Footer)
  );
};

export default CampaignDetails;