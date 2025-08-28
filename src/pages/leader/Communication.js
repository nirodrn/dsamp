import React, { useState } from 'react';
import { Send, Users, Mail, MessageCircle, Heart, Calendar, Filter } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import Card from '../../components/common/Card';

const Communication = () => {
  const [activeTab, setActiveTab] = useState('compose');
  const [message, setMessage] = useState({
    subject: '',
    content: '',
    recipients: 'all'
  });

  const templates = [
    {
      id: 1,
      name: 'Thank You Message',
      subject: 'Thank you for your generous donation!',
      content: 'Dear {donor_name},\n\nThank you so much for your generous donation of ${amount} to our campaign. Your support means the world to us and brings us one step closer to achieving our goal.\n\nWith gratitude,\nThe Campaign Team'
    },
    {
      id: 2,
      name: 'Campaign Update',
      subject: 'Exciting update on your supported campaign',
      content: 'Dear {donor_name},\n\nWe wanted to share some exciting news about the progress of our campaign. Thanks to supporters like you, we have reached {percentage}% of our goal!\n\n[Update details here]\n\nThank you for being part of this journey.\n\nBest regards,\nThe Campaign Team'
    },
    {
      id: 3,
      name: 'Milestone Celebration',
      subject: 'We did it! Milestone reached thanks to you',
      content: 'Dear {donor_name},\n\nWe are thrilled to announce that we have reached a major milestone in our campaign! This achievement would not have been possible without your support.\n\n[Milestone details here]\n\nThank you for believing in our cause.\n\nCelebrating together,\nThe Campaign Team'
    }
  ];

  const sentMessages = [
    {
      id: 1,
      subject: 'Thank you for your donation!',
      recipients: 45,
      sentDate: '2024-11-20',
      openRate: 78,
      status: 'delivered'
    },
    {
      id: 2,
      subject: 'Campaign milestone reached!',
      recipients: 342,
      sentDate: '2024-11-15',
      openRate: 85,
      status: 'delivered'
    },
    {
      id: 3,
      subject: 'Weekly campaign update',
      recipients: 298,
      sentDate: '2024-11-10',
      openRate: 72,
      status: 'delivered'
    }
  ];

  const donorSegments = [
    { id: 'all', name: 'All Donors', count: 342 },
    { id: 'recent', name: 'Recent Donors (Last 30 days)', count: 89 },
    { id: 'recurring', name: 'Recurring Donors', count: 67 },
    { id: 'major', name: 'Major Donors ($500+)', count: 23 },
    { id: 'first-time', name: 'First-time Donors', count: 156 }
  ];

  const handleSendMessage = (e) => {
    e.preventDefault();
    // In a real app, this would send the message
    alert('Message sent successfully!');
    setMessage({ subject: '', content: '', recipients: 'all' });
  };

  const useTemplate = (template) => {
    setMessage({
      ...message,
      subject: template.subject,
      content: template.content
    });
  };

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    React.createElement('div', { className: 'flex' },
      React.createElement(Sidebar),
      
      React.createElement('main', { className: 'flex-1 p-8' },
        React.createElement('div', { className: 'max-w-6xl mx-auto' },
          // Header
          React.createElement('div', { className: 'mb-8' },
            React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 'Donor Communication'),
            React.createElement('p', { className: 'text-gray-600' }, 'Send messages and updates to your supporters')
          ),

          // Tabs
          React.createElement('div', { className: 'flex space-x-1 mb-8' },
            [
              { id: 'compose', label: 'Compose Message', icon: MessageCircle },
              { id: 'templates', label: 'Templates', icon: Mail },
              { id: 'sent', label: 'Sent Messages', icon: Send }
            ].map(tab =>
              React.createElement('button', {
                key: tab.id,
                onClick: () => setActiveTab(tab.id),
                className: `flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`
              },
                React.createElement(tab.icon, { className: 'h-4 w-4 mr-2' }),
                tab.label
              )
            )
          ),

          // Compose Message Tab
          activeTab === 'compose' && React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-3 gap-8' },
            React.createElement('div', { className: 'lg:col-span-2' },
              React.createElement(Card, null,
                React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 mb-6' }, 'Compose New Message'),
                React.createElement('form', { onSubmit: handleSendMessage, className: 'space-y-6' },
                  React.createElement('div', null,
                    React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Recipients'),
                    React.createElement('select', {
                      value: message.recipients,
                      onChange: (e) => setMessage({ ...message, recipients: e.target.value }),
                      className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                    },
                      donorSegments.map(segment =>
                        React.createElement('option', { key: segment.id, value: segment.id }, 
                          `${segment.name} (${segment.count} donors)`
                        )
                      )
                    )
                  ),
                  React.createElement('div', null,
                    React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Subject'),
                    React.createElement('input', {
                      type: 'text',
                      value: message.subject,
                      onChange: (e) => setMessage({ ...message, subject: e.target.value }),
                      required: true,
                      className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary',
                      placeholder: 'Enter message subject...'
                    })
                  ),
                  React.createElement('div', null,
                    React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Message'),
                    React.createElement('textarea', {
                      value: message.content,
                      onChange: (e) => setMessage({ ...message, content: e.target.value }),
                      required: true,
                      rows: 12,
                      className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary',
                      placeholder: 'Write your message...'
                    })
                  ),
                  React.createElement('div', { className: 'flex space-x-4' },
                    React.createElement('button', {
                      type: 'submit',
                      className: 'btn-primary flex items-center'
                    },
                      React.createElement(Send, { className: 'h-4 w-4 mr-2' }),
                      'Send Message'
                    ),
                    React.createElement('button', {
                      type: 'button',
                      className: 'btn-secondary'
                    }, 'Save Draft'),
                    React.createElement('button', {
                      type: 'button',
                      className: 'px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors'
                    }, 'Preview')
                  )
                )
              )
            ),
            React.createElement('div', null,
              React.createElement(Card, null,
                React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 mb-4' }, 'Quick Templates'),
                React.createElement('div', { className: 'space-y-3' },
                  templates.map(template =>
                    React.createElement('button', {
                      key: template.id,
                      onClick: () => useTemplate(template),
                      className: 'w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors'
                    },
                      React.createElement('h4', { className: 'font-medium text-gray-900 mb-1' }, template.name),
                      React.createElement('p', { className: 'text-sm text-gray-600' }, template.subject)
                    )
                  )
                )
              )
            )
          ),

          // Templates Tab
          activeTab === 'templates' && React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' },
            templates.map(template =>
              React.createElement(Card, { key: template.id },
                React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 mb-3' }, template.name),
                React.createElement('p', { className: 'text-sm text-gray-600 mb-4' }, template.subject),
                React.createElement('div', { className: 'bg-gray-50 p-3 rounded-lg mb-4' },
                  React.createElement('p', { className: 'text-sm text-gray-700 line-clamp-4' }, 
                    template.content.substring(0, 150) + '...'
                  )
                ),
                React.createElement('div', { className: 'flex space-x-2' },
                  React.createElement('button', {
                    onClick: () => {
                      setActiveTab('compose');
                      useTemplate(template);
                    },
                    className: 'flex-1 btn-primary text-sm'
                  }, 'Use Template'),
                  React.createElement('button', { className: 'flex-1 btn-secondary text-sm' }, 'Edit')
                )
              )
            )
          ),

          // Sent Messages Tab
          activeTab === 'sent' && React.createElement(Card, null,
            React.createElement('div', { className: 'flex items-center justify-between mb-6' },
              React.createElement('h3', { className: 'text-lg font-semibold text-gray-900' }, 'Sent Messages'),
              React.createElement('div', { className: 'flex items-center space-x-2' },
                React.createElement(Filter, { className: 'h-5 w-5 text-gray-500' }),
                React.createElement('select', { className: 'px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary' },
                  React.createElement('option', { value: 'all' }, 'All Messages'),
                  React.createElement('option', { value: 'delivered' }, 'Delivered'),
                  React.createElement('option', { value: 'pending' }, 'Pending')
                )
              )
            ),
            React.createElement('div', { className: 'overflow-x-auto' },
              React.createElement('table', { className: 'w-full' },
                React.createElement('thead', null,
                  React.createElement('tr', { className: 'border-b border-gray-200' },
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Subject'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Recipients'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Sent Date'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Open Rate'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Status')
                  )
                ),
                React.createElement('tbody', null,
                  sentMessages.map(msg =>
                    React.createElement('tr', {
                      key: msg.id,
                      className: 'border-b border-gray-100 hover:bg-gray-50 transition-colors'
                    },
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'font-medium text-gray-900' }, msg.subject)
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'flex items-center' },
                          React.createElement(Users, { className: 'h-4 w-4 text-gray-400 mr-2' }),
                          msg.recipients
                        )
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'flex items-center' },
                          React.createElement(Calendar, { className: 'h-4 w-4 text-gray-400 mr-2' }),
                          new Date(msg.sentDate).toLocaleDateString()
                        )
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'text-green-600 font-medium' }, `${msg.openRate}%`)
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('span', { className: 'px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full' }, 
                          msg.status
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
    )
  );
};

export default Communication;