import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Calendar, Heart, Award, Edit3, Save, X } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import Card from '../../components/common/Card';

const DonorProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    address: '123 Main St, New York, NY 10001',
    joinDate: '2023-06-15',
    bio: 'Passionate about making a difference in education and healthcare initiatives around the world.',
    interests: ['Education', 'Healthcare', 'Environment', 'Community Development'],
    donationPreferences: {
      anonymous: false,
      newsletter: true,
      updates: true,
      monthlyReports: true
    }
  });

  const donorStats = {
    totalDonated: 2450,
    campaignsSupported: 8,
    donorGrade: 'Gold',
    impactScore: 92,
    rank: 156
  };

  const achievements = [
    { icon: Heart, title: 'First Donation', description: 'Made your first donation', date: '2023-06-20', earned: true },
    { icon: Award, title: 'Generous Giver', description: 'Donated over $1,000', date: '2023-09-15', earned: true },
    { icon: User, title: 'Community Builder', description: 'Supported 5+ campaigns', date: '2024-02-10', earned: true },
    { icon: Calendar, title: 'Loyal Supporter', description: 'Donated for 6 consecutive months', date: null, earned: false }
  ];

  const handleInputChange = (field, value) => {
    setProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePreferenceChange = (field, value) => {
    setProfile(prev => ({
      ...prev,
      donationPreferences: {
        ...prev.donationPreferences,
        [field]: value
      }
    }));
  };

  const handleSave = () => {
    setIsEditing(false);
    // In a real app, this would save to backend
  };

  const handleCancel = () => {
    setIsEditing(false);
    // In a real app, this would revert changes
  };

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    React.createElement('div', { className: 'flex' },
      React.createElement(Sidebar),
      
      React.createElement('main', { className: 'flex-1 p-8' },
        React.createElement('div', { className: 'max-w-4xl mx-auto' },
          // Header
          React.createElement('div', { className: 'flex items-center justify-between mb-8' },
            React.createElement('div', null,
              React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 'My Profile'),
              React.createElement('p', { className: 'text-gray-600' }, 'Manage your account information and preferences')
            ),
            React.createElement('div', { className: 'flex space-x-3' },
              isEditing ? [
                React.createElement('button', {
                  key: 'save',
                  onClick: handleSave,
                  className: 'flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors'
                },
                  React.createElement(Save, { className: 'h-4 w-4 mr-2' }),
                  'Save'
                ),
                React.createElement('button', {
                  key: 'cancel',
                  onClick: handleCancel,
                  className: 'flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors'
                },
                  React.createElement(X, { className: 'h-4 w-4 mr-2' }),
                  'Cancel'
                )
              ] : React.createElement('button', {
                onClick: () => setIsEditing(true),
                className: 'flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors'
              },
                React.createElement(Edit3, { className: 'h-4 w-4 mr-2' }),
                'Edit Profile'
              )
            )
          ),

          React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-3 gap-8' },
            // Profile Info
            React.createElement('div', { className: 'lg:col-span-2 space-y-6' },
              // Basic Information
              React.createElement(Card, null,
                React.createElement('h2', { className: 'text-xl font-semibold text-gray-900 mb-6' }, 'Basic Information'),
                React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-6' },
                  React.createElement('div', null,
                    React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'First Name'),
                    isEditing ? React.createElement('input', {
                      type: 'text',
                      value: profile.firstName,
                      onChange: (e) => handleInputChange('firstName', e.target.value),
                      className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                    }) : React.createElement('p', { className: 'text-gray-900' }, profile.firstName)
                  ),
                  React.createElement('div', null,
                    React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Last Name'),
                    isEditing ? React.createElement('input', {
                      type: 'text',
                      value: profile.lastName,
                      onChange: (e) => handleInputChange('lastName', e.target.value),
                      className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                    }) : React.createElement('p', { className: 'text-gray-900' }, profile.lastName)
                  ),
                  React.createElement('div', null,
                    React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Email'),
                    React.createElement('div', { className: 'flex items-center' },
                      React.createElement(Mail, { className: 'h-5 w-5 text-gray-400 mr-3' }),
                      isEditing ? React.createElement('input', {
                        type: 'email',
                        value: profile.email,
                        onChange: (e) => handleInputChange('email', e.target.value),
                        className: 'flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                      }) : React.createElement('p', { className: 'text-gray-900' }, profile.email)
                    )
                  ),
                  React.createElement('div', null,
                    React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Phone'),
                    React.createElement('div', { className: 'flex items-center' },
                      React.createElement(Phone, { className: 'h-5 w-5 text-gray-400 mr-3' }),
                      isEditing ? React.createElement('input', {
                        type: 'tel',
                        value: profile.phone,
                        onChange: (e) => handleInputChange('phone', e.target.value),
                        className: 'flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                      }) : React.createElement('p', { className: 'text-gray-900' }, profile.phone)
                    )
                  )
                ),
                React.createElement('div', { className: 'mt-6' },
                  React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Address'),
                  React.createElement('div', { className: 'flex items-start' },
                    React.createElement(MapPin, { className: 'h-5 w-5 text-gray-400 mr-3 mt-1' }),
                    isEditing ? React.createElement('textarea', {
                      value: profile.address,
                      onChange: (e) => handleInputChange('address', e.target.value),
                      rows: 2,
                      className: 'flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                    }) : React.createElement('p', { className: 'text-gray-900' }, profile.address)
                  )
                ),
                React.createElement('div', { className: 'mt-6' },
                  React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Bio'),
                  isEditing ? React.createElement('textarea', {
                    value: profile.bio,
                    onChange: (e) => handleInputChange('bio', e.target.value),
                    rows: 3,
                    className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                  }) : React.createElement('p', { className: 'text-gray-900' }, profile.bio)
                )
              ),

              // Interests
              React.createElement(Card, null,
                React.createElement('h2', { className: 'text-xl font-semibold text-gray-900 mb-6' }, 'Interests'),
                React.createElement('div', { className: 'flex flex-wrap gap-2' },
                  profile.interests.map((interest, index) =>
                    React.createElement('span', {
                      key: index,
                      className: 'px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium'
                    }, interest)
                  )
                )
              ),

              // Preferences
              React.createElement(Card, null,
                React.createElement('h2', { className: 'text-xl font-semibold text-gray-900 mb-6' }, 'Notification Preferences'),
                React.createElement('div', { className: 'space-y-4' },
                  React.createElement('label', { className: 'flex items-center' },
                    React.createElement('input', {
                      type: 'checkbox',
                      checked: profile.donationPreferences.anonymous,
                      onChange: (e) => handlePreferenceChange('anonymous', e.target.checked),
                      disabled: !isEditing,
                      className: 'h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded mr-3'
                    }),
                    React.createElement('div', null,
                      React.createElement('div', { className: 'font-medium text-gray-900' }, 'Anonymous Donations'),
                      React.createElement('div', { className: 'text-sm text-gray-600' }, 'Hide my name from public donation lists')
                    )
                  ),
                  React.createElement('label', { className: 'flex items-center' },
                    React.createElement('input', {
                      type: 'checkbox',
                      checked: profile.donationPreferences.newsletter,
                      onChange: (e) => handlePreferenceChange('newsletter', e.target.checked),
                      disabled: !isEditing,
                      className: 'h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded mr-3'
                    }),
                    React.createElement('div', null,
                      React.createElement('div', { className: 'font-medium text-gray-900' }, 'Newsletter'),
                      React.createElement('div', { className: 'text-sm text-gray-600' }, 'Receive monthly newsletter with impact stories')
                    )
                  ),
                  React.createElement('label', { className: 'flex items-center' },
                    React.createElement('input', {
                      type: 'checkbox',
                      checked: profile.donationPreferences.updates,
                      onChange: (e) => handlePreferenceChange('updates', e.target.checked),
                      disabled: !isEditing,
                      className: 'h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded mr-3'
                    }),
                    React.createElement('div', null,
                      React.createElement('div', { className: 'font-medium text-gray-900' }, 'Campaign Updates'),
                      React.createElement('div', { className: 'text-sm text-gray-600' }, 'Get notified when campaigns you support post updates')
                    )
                  ),
                  React.createElement('label', { className: 'flex items-center' },
                    React.createElement('input', {
                      type: 'checkbox',
                      checked: profile.donationPreferences.monthlyReports,
                      onChange: (e) => handlePreferenceChange('monthlyReports', e.target.checked),
                      disabled: !isEditing,
                      className: 'h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded mr-3'
                    }),
                    React.createElement('div', null,
                      React.createElement('div', { className: 'font-medium text-gray-900' }, 'Monthly Reports'),
                      React.createElement('div', { className: 'text-sm text-gray-600' }, 'Receive detailed impact reports monthly')
                    )
                  )
                )
              )
            ),

            // Sidebar Stats & Achievements
            React.createElement('div', { className: 'space-y-6' },
              // Stats Card
              React.createElement(Card, null,
                React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 mb-4' }, 'Your Impact'),
                React.createElement('div', { className: 'space-y-4' },
                  React.createElement('div', { className: 'text-center p-4 bg-primary/5 rounded-lg' },
                    React.createElement('div', { className: 'text-2xl font-bold text-primary mb-1' }, 
                      `$${donorStats.totalDonated.toLocaleString()}`
                    ),
                    React.createElement('div', { className: 'text-gray-600 text-sm' }, 'Total Donated')
                  ),
                  React.createElement('div', { className: 'grid grid-cols-2 gap-4' },
                    React.createElement('div', { className: 'text-center' },
                      React.createElement('div', { className: 'text-xl font-bold text-gray-900' }, donorStats.campaignsSupported),
                      React.createElement('div', { className: 'text-gray-600 text-xs' }, 'Campaigns')
                    ),
                    React.createElement('div', { className: 'text-center' },
                      React.createElement('div', { className: 'text-xl font-bold text-gray-900' }, `#${donorStats.rank}`),
                      React.createElement('div', { className: 'text-gray-600 text-xs' }, 'Rank')
                    )
                  ),
                  React.createElement('div', { className: 'text-center' },
                    React.createElement('div', { className: 'text-lg font-bold text-warning mb-1' }, donorStats.donorGrade),
                    React.createElement('div', { className: 'text-gray-600 text-sm' }, 'Donor Grade')
                  )
                )
              ),

              // Member Since
              React.createElement(Card, null,
                React.createElement('div', { className: 'flex items-center mb-4' },
                  React.createElement(Calendar, { className: 'h-5 w-5 text-gray-400 mr-3' }),
                  React.createElement('h3', { className: 'text-lg font-semibold text-gray-900' }, 'Member Since')
                ),
                React.createElement('p', { className: 'text-gray-600' }, 
                  new Date(profile.joinDate).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })
                )
              ),

              // Achievements
              React.createElement(Card, null,
                React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 mb-4' }, 'Achievements'),
                React.createElement('div', { className: 'space-y-3' },
                  achievements.map((achievement, index) =>
                    React.createElement('div', {
                      key: index,
                      className: `flex items-center p-3 rounded-lg ${
                        achievement.earned ? 'bg-green-50 border border-green-200' : 'bg-gray-50 border border-gray-200'
                      }`
                    },
                      React.createElement('div', {
                        className: `p-2 rounded-full mr-3 ${
                          achievement.earned ? 'bg-green-100' : 'bg-gray-100'
                        }`
                      },
                        React.createElement(achievement.icon, {
                          className: `h-5 w-5 ${
                            achievement.earned ? 'text-green-600' : 'text-gray-400'
                          }`
                        })
                      ),
                      React.createElement('div', { className: 'flex-1' },
                        React.createElement('div', {
                          className: `font-medium ${
                            achievement.earned ? 'text-green-900' : 'text-gray-500'
                          }`
                        }, achievement.title),
                        React.createElement('div', {
                          className: `text-xs ${
                            achievement.earned ? 'text-green-700' : 'text-gray-400'
                          }`
                        }, achievement.description),
                        achievement.earned && achievement.date && React.createElement('div', {
                          className: 'text-xs text-green-600 mt-1'
                        }, `Earned ${new Date(achievement.date).toLocaleDateString()}`)
                      )
                    )
                  )
                )
              )
            )
          )
        )
      )
    )
  );
};

export default DonorProfile;