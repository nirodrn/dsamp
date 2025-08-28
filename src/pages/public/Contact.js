import React from 'react';
import { Mail, Phone, MapPin, Clock, MessageCircle, HelpCircle } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';

const Contact = () => {
  const contactMethods = [
    {
      icon: Mail,
      title: 'Email Us',
      description: 'Get in touch via email',
      contact: 'support@charityconnect.com',
      availability: '24/7 - Response within 24 hours'
    },
    {
      icon: Phone,
      title: 'Call Us',
      description: 'Speak with our team directly',
      contact: '+1 (555) 123-4567',
      availability: 'Mon-Fri: 9 AM - 6 PM EST'
    },
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Chat with support instantly',
      contact: 'Available on website',
      availability: 'Mon-Fri: 9 AM - 6 PM EST'
    }
  ];

  const offices = [
    {
      city: 'New York',
      address: '123 Charity Avenue, NY 10001',
      phone: '+1 (555) 123-4567',
      email: 'ny@charityconnect.com'
    },
    {
      city: 'San Francisco',
      address: '456 Donation Street, CA 94102',
      phone: '+1 (555) 987-6543',
      email: 'sf@charityconnect.com'
    },
    {
      city: 'London',
      address: '789 Giving Lane, London SW1A 1AA',
      phone: '+44 20 7123 4567',
      email: 'london@charityconnect.com'
    }
  ];

  const departments = [
    { name: 'General Support', email: 'support@charityconnect.com', description: 'Account help, donations, technical issues' },
    { name: 'Campaign Partnerships', email: 'partnerships@charityconnect.com', description: 'Charity organizations, campaign creation' },
    { name: 'Media & Press', email: 'press@charityconnect.com', description: 'Press inquiries, media relations' },
    { name: 'Legal & Compliance', email: 'legal@charityconnect.com', description: 'Legal questions, compliance issues' }
  ];

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    // Hero Section
    React.createElement('section', { className: 'gradient-bg text-white py-20' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'text-center' },
          React.createElement('h1', { className: 'text-5xl md:text-6xl font-bold mb-6' }, 'Contact Us'),
          React.createElement('p', { className: 'text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90' }, 
            'We\'re here to help! Reach out to our team for support, partnerships, or general inquiries.'
          )
        )
      )
    ),

    // Contact Methods
    React.createElement('section', { className: 'py-16 bg-white' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'text-center mb-12' },
          React.createElement('h2', { className: 'text-4xl font-bold text-gray-900 mb-4' }, 'Get In Touch'),
          React.createElement('p', { className: 'text-xl text-gray-600' }, 
            'Choose the best way to reach us'
          )
        ),
        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-8' },
          contactMethods.map((method, index) =>
            React.createElement('div', { key: index, className: 'card text-center' },
              React.createElement('div', { className: 'flex justify-center mb-6' },
                React.createElement('div', { className: 'bg-primary/10 p-4 rounded-full' },
                  React.createElement(method.icon, { className: 'h-8 w-8 text-primary' })
                )
              ),
              React.createElement('h3', { className: 'text-xl font-semibold text-gray-900 mb-3' }, method.title),
              React.createElement('p', { className: 'text-gray-600 mb-4' }, method.description),
              React.createElement('p', { className: 'text-primary font-medium mb-2' }, method.contact),
              React.createElement('p', { className: 'text-sm text-gray-500' }, method.availability)
            )
          )
        )
      )
    ),

    // Contact Form
    React.createElement('section', { className: 'py-16 bg-gray-50' },
      React.createElement('div', { className: 'max-w-4xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'card' },
          React.createElement('div', { className: 'text-center mb-8' },
            React.createElement('h2', { className: 'text-3xl font-bold text-gray-900 mb-4' }, 'Send Us a Message'),
            React.createElement('p', { className: 'text-gray-600' }, 
              'Fill out the form below and we\'ll get back to you as soon as possible'
            )
          ),
          React.createElement('form', { className: 'space-y-6' },
            React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-6' },
              React.createElement('div', null,
                React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'First Name'),
                React.createElement('input', {
                  type: 'text',
                  className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                })
              ),
              React.createElement('div', null,
                React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Last Name'),
                React.createElement('input', {
                  type: 'text',
                  className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                })
              )
            ),
            React.createElement('div', null,
              React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Email'),
              React.createElement('input', {
                type: 'email',
                className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
              })
            ),
            React.createElement('div', null,
              React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Subject'),
              React.createElement('select', {
                className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
              },
                React.createElement('option', { value: '' }, 'Select a topic'),
                React.createElement('option', { value: 'support' }, 'General Support'),
                React.createElement('option', { value: 'donation' }, 'Donation Issue'),
                React.createElement('option', { value: 'partnership' }, 'Partnership Inquiry'),
                React.createElement('option', { value: 'press' }, 'Media Inquiry'),
                React.createElement('option', { value: 'other' }, 'Other')
              )
            ),
            React.createElement('div', null,
              React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Message'),
              React.createElement('textarea', {
                rows: 6,
                className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
              })
            ),
            React.createElement('button', {
              type: 'submit',
              className: 'w-full btn-primary'
            }, 'Send Message')
          )
        )
      )
    ),

    // Departments
    React.createElement('section', { className: 'py-16 bg-white' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'text-center mb-12' },
          React.createElement('h2', { className: 'text-3xl font-bold text-gray-900 mb-4' }, 'Department Contacts'),
          React.createElement('p', { className: 'text-gray-600' }, 
            'Reach out to the right team for your specific needs'
          )
        ),
        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-6' },
          departments.map((dept, index) =>
            React.createElement('div', { key: index, className: 'card' },
              React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 mb-2' }, dept.name),
              React.createElement('p', { className: 'text-primary font-medium mb-3' }, dept.email),
              React.createElement('p', { className: 'text-gray-600' }, dept.description)
            )
          )
        )
      )
    ),

    // Office Locations
    React.createElement('section', { className: 'py-16 bg-gray-50' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'text-center mb-12' },
          React.createElement('h2', { className: 'text-3xl font-bold text-gray-900 mb-4' }, 'Our Offices'),
          React.createElement('p', { className: 'text-gray-600' }, 
            'Visit us at one of our global locations'
          )
        ),
        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-8' },
          offices.map((office, index) =>
            React.createElement('div', { key: index, className: 'card text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(MapPin, { className: 'h-8 w-8 text-primary' })
              ),
              React.createElement('h3', { className: 'text-xl font-semibold text-gray-900 mb-3' }, office.city),
              React.createElement('p', { className: 'text-gray-600 mb-3' }, office.address),
              React.createElement('p', { className: 'text-gray-600 mb-2' }, office.phone),
              React.createElement('p', { className: 'text-primary' }, office.email)
            )
          )
        )
      )
    ),

    React.createElement(Footer)
  );
};

export default Contact;