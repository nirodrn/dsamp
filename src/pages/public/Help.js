import React from 'react';
import { Search, HelpCircle, MessageCircle, Mail, Phone } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';

const Help = () => {
  const faqCategories = [
    {
      title: 'Getting Started',
      faqs: [
        { question: 'How do I create an account?', answer: 'Click the "Register" button and fill out the form with your basic information. You\'ll receive a confirmation email to verify your account.' },
        { question: 'Is it free to use CharityConnect?', answer: 'Yes, creating an account and browsing campaigns is completely free. We only charge a small processing fee on donations.' },
        { question: 'How do I find campaigns to support?', answer: 'Use our campaign browser to search by category, location, or keywords. You can also browse featured campaigns on our homepage.' }
      ]
    },
    {
      title: 'Making Donations',
      faqs: [
        { question: 'How do I make a donation?', answer: 'Visit any campaign page and click the "Donate Now" button. Choose your amount and payment method to complete the donation.' },
        { question: 'What payment methods do you accept?', answer: 'We accept all major credit cards, PayPal, and bank transfers. All payments are processed securely.' },
        { question: 'Can I make recurring donations?', answer: 'Yes, you can set up monthly recurring donations when making your initial donation.' },
        { question: 'Is my donation tax-deductible?', answer: 'Most donations are tax-deductible. You\'ll receive a receipt after each donation for your tax records.' }
      ]
    },
    {
      title: 'Campaign Management',
      faqs: [
        { question: 'How do I create a campaign?', answer: 'Campaign creation is handled by our partner organizations. Contact us if you represent a charitable organization.' },
        { question: 'How are campaigns verified?', answer: 'All campaigns go through a thorough verification process including background checks and documentation review.' },
        { question: 'How do I track campaign progress?', answer: 'Campaign leaders provide regular updates, and donors can see real-time progress on campaign pages.' }
      ]
    },
    {
      title: 'Account & Security',
      faqs: [
        { question: 'How do I update my profile?', answer: 'Log in to your account and visit the Profile section to update your information.' },
        { question: 'Is my personal information secure?', answer: 'Yes, we use bank-level encryption and never share your personal information with third parties.' },
        { question: 'How do I delete my account?', answer: 'Contact our support team, and we\'ll help you delete your account while preserving your donation history for tax purposes.' }
      ]
    }
  ];

  const contactOptions = [
    { icon: Mail, title: 'Email Support', description: 'Get help via email', contact: 'support@charityconnect.com' },
    { icon: Phone, title: 'Phone Support', description: 'Call us during business hours', contact: '+1 (555) 123-4567' },
    { icon: MessageCircle, title: 'Live Chat', description: 'Chat with our team', contact: 'Available 9 AM - 6 PM EST' }
  ];

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    // Hero Section
    React.createElement('section', { className: 'gradient-bg text-white py-20' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'text-center' },
          React.createElement('h1', { className: 'text-5xl md:text-6xl font-bold mb-6' }, 'How Can We Help?'),
          React.createElement('p', { className: 'text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90' }, 
            'Find answers to common questions or get in touch with our support team.'
          ),
          React.createElement('div', { className: 'max-w-md mx-auto relative' },
            React.createElement('input', {
              type: 'text',
              placeholder: 'Search for help...',
              className: 'w-full px-4 py-3 pl-12 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white'
            }),
            React.createElement(Search, { className: 'absolute left-4 top-3.5 h-5 w-5 text-gray-400' })
          )
        )
      )
    ),

    // Quick Help
    React.createElement('section', { className: 'py-16 bg-white' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'text-center mb-12' },
          React.createElement('h2', { className: 'text-4xl font-bold text-gray-900 mb-4' }, 'Quick Help'),
          React.createElement('p', { className: 'text-xl text-gray-600' }, 
            'Get started with these common tasks'
          )
        ),
        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-8' },
          [
            { title: 'Make Your First Donation', description: 'Learn how to find and support campaigns', link: '#donations' },
            { title: 'Track Your Impact', description: 'See how your donations are making a difference', link: '#tracking' },
            { title: 'Manage Your Account', description: 'Update settings and preferences', link: '#account' }
          ].map((item, index) =>
            React.createElement('div', { key: index, className: 'card text-center hover:shadow-xl transition-all duration-300' },
              React.createElement(HelpCircle, { className: 'h-12 w-12 text-primary mx-auto mb-4' }),
              React.createElement('h3', { className: 'text-xl font-semibold text-gray-900 mb-3' }, item.title),
              React.createElement('p', { className: 'text-gray-600 mb-4' }, item.description),
              React.createElement('a', { href: item.link, className: 'text-primary font-medium hover:underline' }, 'Learn More →')
            )
          )
        )
      )
    ),

    // FAQ Section
    React.createElement('section', { className: 'py-16 bg-gray-50' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'text-center mb-12' },
          React.createElement('h2', { className: 'text-4xl font-bold text-gray-900 mb-4' }, 'Frequently Asked Questions'),
          React.createElement('p', { className: 'text-xl text-gray-600' }, 
            'Find answers to the most common questions about CharityConnect'
          )
        ),
        React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-8' },
          faqCategories.map((category, categoryIndex) =>
            React.createElement('div', { key: categoryIndex, className: 'card' },
              React.createElement('h3', { className: 'text-2xl font-semibold text-gray-900 mb-6' }, category.title),
              React.createElement('div', { className: 'space-y-4' },
                category.faqs.map((faq, faqIndex) =>
                  React.createElement('div', { key: faqIndex, className: 'border-b border-gray-200 pb-4 last:border-b-0' },
                    React.createElement('h4', { className: 'text-lg font-medium text-gray-900 mb-2' }, faq.question),
                    React.createElement('p', { className: 'text-gray-600' }, faq.answer)
                  )
                )
              )
            )
          )
        )
      )
    ),

    // Contact Section
    React.createElement('section', { className: 'py-16 bg-white' },
      React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
        React.createElement('div', { className: 'text-center mb-12' },
          React.createElement('h2', { className: 'text-4xl font-bold text-gray-900 mb-4' }, 'Still Need Help?'),
          React.createElement('p', { className: 'text-xl text-gray-600' }, 
            'Our support team is here to help you with any questions'
          )
        ),
        React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-8' },
          contactOptions.map((option, index) =>
            React.createElement('div', { key: index, className: 'card text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement('div', { className: 'bg-primary/10 p-4 rounded-full' },
                  React.createElement(option.icon, { className: 'h-8 w-8 text-primary' })
                )
              ),
              React.createElement('h3', { className: 'text-xl font-semibold text-gray-900 mb-3' }, option.title),
              React.createElement('p', { className: 'text-gray-600 mb-4' }, option.description),
              React.createElement('p', { className: 'text-primary font-medium' }, option.contact)
            )
          )
        )
      )
    ),

    React.createElement(Footer)
  );
};

export default Help;