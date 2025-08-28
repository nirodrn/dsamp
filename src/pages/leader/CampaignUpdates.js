import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Edit3, Eye, Trash2, Image, Calendar } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import Card from '../../components/common/Card';

const CampaignUpdates = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newUpdate, setNewUpdate] = useState({
    title: '',
    content: '',
    image: null
  });

  // Mock campaign data
  const campaign = {
    id: 1,
    title: 'Clean Water for Rural Communities'
  };

  const updates = [
    {
      id: 1,
      title: 'First Well Completed!',
      content: 'We are thrilled to announce that our first well has been successfully completed and is now providing clean water to over 200 families in the village of Kibera. This milestone represents months of hard work and community collaboration.',
      date: '2024-11-15',
      views: 1250,
      likes: 89,
      image: 'https://images.pexels.com/photos/1125135/pexels-photo-1125135.jpeg?w=400&h=250&fit=crop',
      status: 'published'
    },
    {
      id: 2,
      title: 'Community Training Program',
      content: 'Local community members are being trained on well maintenance and water quality testing to ensure long-term sustainability of the project. The training program will run for two weeks.',
      date: '2024-11-10',
      views: 890,
      likes: 67,
      image: 'https://images.pexels.com/photos/5088017/pexels-photo-5088017.jpeg?w=400&h=250&fit=crop',
      status: 'published'
    },
    {
      id: 3,
      title: 'Equipment Delivery Update',
      content: 'All necessary drilling equipment has arrived at the site and our team is preparing for the second well construction phase.',
      date: '2024-11-05',
      views: 654,
      likes: 45,
      image: null,
      status: 'draft'
    }
  ];

  const handleAddUpdate = (e) => {
    e.preventDefault();
    // In a real app, this would save to backend
    setShowAddForm(false);
    setNewUpdate({ title: '', content: '', image: null });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'published': return 'bg-green-100 text-green-800';
      case 'draft': return 'bg-yellow-100 text-yellow-800';
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    React.createElement('div', { className: 'flex' },
      React.createElement(Sidebar),
      
      React.createElement('main', { className: 'flex-1 p-8' },
        React.createElement('div', { className: 'max-w-4xl mx-auto' },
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
                React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 'Campaign Updates'),
                React.createElement('p', { className: 'text-gray-600' }, campaign.title)
              )
            ),
            React.createElement('button', {
              onClick: () => setShowAddForm(true),
              className: 'btn-primary flex items-center'
            },
              React.createElement(Plus, { className: 'h-4 w-4 mr-2' }),
              'Add Update'
            )
          ),

          // Add Update Form
          showAddForm && React.createElement(Card, { className: 'mb-8' },
            React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 mb-6' }, 'Add New Update'),
            React.createElement('form', { onSubmit: handleAddUpdate, className: 'space-y-6' },
              React.createElement('div', null,
                React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Update Title'),
                React.createElement('input', {
                  type: 'text',
                  value: newUpdate.title,
                  onChange: (e) => setNewUpdate({ ...newUpdate, title: e.target.value }),
                  required: true,
                  className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary',
                  placeholder: 'Enter update title...'
                })
              ),
              React.createElement('div', null,
                React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Content'),
                React.createElement('textarea', {
                  value: newUpdate.content,
                  onChange: (e) => setNewUpdate({ ...newUpdate, content: e.target.value }),
                  required: true,
                  rows: 6,
                  className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary',
                  placeholder: 'Write your update content...'
                })
              ),
              React.createElement('div', null,
                React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Image (Optional)'),
                React.createElement('div', { className: 'border-2 border-dashed border-gray-300 rounded-lg p-6 text-center' },
                  React.createElement(Image, { className: 'h-12 w-12 text-gray-400 mx-auto mb-4' }),
                  React.createElement('p', { className: 'text-gray-600 mb-2' }, 'Click to upload or drag and drop'),
                  React.createElement('p', { className: 'text-sm text-gray-500' }, 'PNG, JPG, GIF up to 10MB'),
                  React.createElement('input', {
                    type: 'file',
                    accept: 'image/*',
                    className: 'hidden'
                  })
                )
              ),
              React.createElement('div', { className: 'flex space-x-4' },
                React.createElement('button', {
                  type: 'submit',
                  className: 'btn-primary'
                }, 'Publish Update'),
                React.createElement('button', {
                  type: 'button',
                  className: 'btn-secondary'
                }, 'Save as Draft'),
                React.createElement('button', {
                  type: 'button',
                  onClick: () => setShowAddForm(false),
                  className: 'px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors'
                }, 'Cancel')
              )
            )
          ),

          // Updates List
          React.createElement('div', { className: 'space-y-6' },
            updates.map(update =>
              React.createElement(Card, { key: update.id },
                React.createElement('div', { className: 'flex items-start justify-between mb-4' },
                  React.createElement('div', { className: 'flex-1' },
                    React.createElement('div', { className: 'flex items-center space-x-3 mb-2' },
                      React.createElement('h3', { className: 'text-xl font-semibold text-gray-900' }, update.title),
                      React.createElement('span', {
                        className: `px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(update.status)}`
                      }, update.status.charAt(0).toUpperCase() + update.status.slice(1))
                    ),
                    React.createElement('div', { className: 'flex items-center space-x-4 text-sm text-gray-500 mb-3' },
                      React.createElement('div', { className: 'flex items-center' },
                        React.createElement(Calendar, { className: 'h-4 w-4 mr-1' }),
                        new Date(update.date).toLocaleDateString()
                      ),
                      React.createElement('div', null, `${update.views} views`),
                      React.createElement('div', null, `${update.likes} likes`)
                    )
                  ),
                  React.createElement('div', { className: 'flex space-x-2' },
                    React.createElement('button', { className: 'p-2 text-gray-600 hover:text-primary transition-colors' },
                      React.createElement(Eye, { className: 'h-4 w-4' })
                    ),
                    React.createElement('button', { className: 'p-2 text-gray-600 hover:text-primary transition-colors' },
                      React.createElement(Edit3, { className: 'h-4 w-4' })
                    ),
                    React.createElement('button', { className: 'p-2 text-gray-600 hover:text-red-600 transition-colors' },
                      React.createElement(Trash2, { className: 'h-4 w-4' })
                    )
                  )
                ),
                
                React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-6' },
                  update.image && React.createElement('div', null,
                    React.createElement('img', {
                      src: update.image,
                      alt: update.title,
                      className: 'w-full h-32 object-cover rounded-lg'
                    })
                  ),
                  React.createElement('div', { className: update.image ? 'md:col-span-2' : 'md:col-span-3' },
                    React.createElement('p', { className: 'text-gray-600 leading-relaxed' }, update.content)
                  )
                ),

                React.createElement('div', { className: 'mt-6 pt-4 border-t border-gray-100 flex justify-between items-center' },
                  React.createElement('div', { className: 'text-sm text-gray-500' },
                    update.status === 'published' 
                      ? `Published on ${new Date(update.date).toLocaleDateString()}`
                      : 'Draft - Not yet published'
                  ),
                  React.createElement('div', { className: 'flex space-x-3' },
                    update.status === 'draft' && React.createElement('button', { className: 'text-primary hover:text-primary/80 text-sm font-medium' }, 'Publish Now'),
                    React.createElement('button', { className: 'text-gray-600 hover:text-gray-800 text-sm font-medium' }, 'View Public Page'),
                    React.createElement('button', { className: 'text-gray-600 hover:text-gray-800 text-sm font-medium' }, 'Share Update')
                  )
                )
              )
            )
          ),

          // Empty State
          updates.length === 0 && React.createElement(Card, { className: 'text-center py-12' },
            React.createElement('div', { className: 'flex justify-center mb-4' },
              React.createElement(Calendar, { className: 'h-12 w-12 text-gray-400' })
            ),
            React.createElement('h3', { className: 'text-lg font-medium text-gray-900 mb-2' }, 'No updates yet'),
            React.createElement('p', { className: 'text-gray-600 mb-6' }, 'Keep your donors engaged by sharing regular updates about your campaign progress.'),
            React.createElement('button', {
              onClick: () => setShowAddForm(true),
              className: 'btn-primary'
            }, 'Create Your First Update')
          )
        )
      )
    )
  );
};

export default CampaignUpdates;