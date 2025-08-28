import React, { useState } from 'react';
import { Save, Shield, Bell, Mail, Globe, Database, Users, Lock, Eye, EyeOff } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import Card from '../../components/common/Card';

const AdminSettings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [showApiKey, setShowApiKey] = useState(false);
  const [settings, setSettings] = useState({
    general: {
      platformName: 'CharityConnect',
      platformDescription: 'Connecting hearts with causes worldwide',
      supportEmail: 'support@charityconnect.com',
      timezone: 'UTC-5',
      currency: 'USD',
      language: 'English'
    },
    security: {
      twoFactorRequired: true,
      passwordMinLength: 8,
      sessionTimeout: 30,
      maxLoginAttempts: 5,
      apiKey: 'sk_live_51H7...',
      webhookSecret: 'whsec_1234...'
    },
    notifications: {
      emailNotifications: true,
      smsNotifications: false,
      pushNotifications: true,
      weeklyReports: true,
      monthlyReports: true,
      systemAlerts: true
    },
    payments: {
      stripeEnabled: true,
      paypalEnabled: true,
      processingFee: 2.9,
      minimumDonation: 5,
      maximumDonation: 10000,
      recurringEnabled: true
    },
    campaigns: {
      autoApproval: false,
      maxCampaignDuration: 365,
      minGoalAmount: 100,
      maxGoalAmount: 1000000,
      featuredCampaigns: 6,
      requireVerification: true
    }
  });

  const tabs = [
    { id: 'general', label: 'General', icon: Globe },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'payments', label: 'Payments', icon: Database },
    { id: 'campaigns', label: 'Campaigns', icon: Users }
  ];

  const handleSettingChange = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }));
  };

  const handleSave = () => {
    // In a real app, this would save to backend
    alert('Settings saved successfully!');
  };

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    React.createElement('div', { className: 'flex' },
      React.createElement(Sidebar),
      
      React.createElement('main', { className: 'flex-1 p-8' },
        React.createElement('div', { className: 'max-w-6xl mx-auto' },
          // Header
          React.createElement('div', { className: 'flex items-center justify-between mb-8' },
            React.createElement('div', null,
              React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 'Admin Settings'),
              React.createElement('p', { className: 'text-gray-600' }, 'Configure platform settings and preferences')
            ),
            React.createElement('button', {
              onClick: handleSave,
              className: 'btn-primary flex items-center'
            },
              React.createElement(Save, { className: 'h-4 w-4 mr-2' }),
              'Save Changes'
            )
          ),

          React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-4 gap-8' },
            // Sidebar Navigation
            React.createElement('div', { className: 'lg:col-span-1' },
              React.createElement(Card, { padding: 'p-4' },
                React.createElement('nav', { className: 'space-y-2' },
                  tabs.map(tab =>
                    React.createElement('button', {
                      key: tab.id,
                      onClick: () => setActiveTab(tab.id),
                      className: `w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                        activeTab === tab.id
                          ? 'bg-primary text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`
                    },
                      React.createElement(tab.icon, { className: 'h-4 w-4 mr-3' }),
                      tab.label
                    )
                  )
                )
              )
            ),

            // Settings Content
            React.createElement('div', { className: 'lg:col-span-3' },
              // General Settings
              activeTab === 'general' && React.createElement(Card, null,
                React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 mb-6' }, 'General Settings'),
                React.createElement('div', { className: 'space-y-6' },
                  React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-6' },
                    React.createElement('div', null,
                      React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Platform Name'),
                      React.createElement('input', {
                        type: 'text',
                        value: settings.general.platformName,
                        onChange: (e) => handleSettingChange('general', 'platformName', e.target.value),
                        className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                      })
                    ),
                    React.createElement('div', null,
                      React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Support Email'),
                      React.createElement('input', {
                        type: 'email',
                        value: settings.general.supportEmail,
                        onChange: (e) => handleSettingChange('general', 'supportEmail', e.target.value),
                        className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                      })
                    )
                  ),
                  React.createElement('div', null,
                    React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Platform Description'),
                    React.createElement('textarea', {
                      value: settings.general.platformDescription,
                      onChange: (e) => handleSettingChange('general', 'platformDescription', e.target.value),
                      rows: 3,
                      className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                    })
                  ),
                  React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-6' },
                    React.createElement('div', null,
                      React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Timezone'),
                      React.createElement('select', {
                        value: settings.general.timezone,
                        onChange: (e) => handleSettingChange('general', 'timezone', e.target.value),
                        className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                      },
                        React.createElement('option', { value: 'UTC-5' }, 'UTC-5 (EST)'),
                        React.createElement('option', { value: 'UTC-8' }, 'UTC-8 (PST)'),
                        React.createElement('option', { value: 'UTC+0' }, 'UTC+0 (GMT)')
                      )
                    ),
                    React.createElement('div', null,
                      React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Currency'),
                      React.createElement('select', {
                        value: settings.general.currency,
                        onChange: (e) => handleSettingChange('general', 'currency', e.target.value),
                        className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                      },
                        React.createElement('option', { value: 'USD' }, 'USD ($)'),
                        React.createElement('option', { value: 'EUR' }, 'EUR (€)'),
                        React.createElement('option', { value: 'GBP' }, 'GBP (£)')
                      )
                    ),
                    React.createElement('div', null,
                      React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Language'),
                      React.createElement('select', {
                        value: settings.general.language,
                        onChange: (e) => handleSettingChange('general', 'language', e.target.value),
                        className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                      },
                        React.createElement('option', { value: 'English' }, 'English'),
                        React.createElement('option', { value: 'Spanish' }, 'Spanish'),
                        React.createElement('option', { value: 'French' }, 'French')
                      )
                    )
                  )
                )
              ),

              // Security Settings
              activeTab === 'security' && React.createElement(Card, null,
                React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 mb-6' }, 'Security Settings'),
                React.createElement('div', { className: 'space-y-6' },
                  React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-6' },
                    React.createElement('div', null,
                      React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Password Min Length'),
                      React.createElement('input', {
                        type: 'number',
                        value: settings.security.passwordMinLength,
                        onChange: (e) => handleSettingChange('security', 'passwordMinLength', parseInt(e.target.value)),
                        className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                      })
                    ),
                    React.createElement('div', null,
                      React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Session Timeout (minutes)'),
                      React.createElement('input', {
                        type: 'number',
                        value: settings.security.sessionTimeout,
                        onChange: (e) => handleSettingChange('security', 'sessionTimeout', parseInt(e.target.value)),
                        className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                      })
                    )
                  ),
                  React.createElement('div', null,
                    React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'API Key'),
                    React.createElement('div', { className: 'relative' },
                      React.createElement('input', {
                        type: showApiKey ? 'text' : 'password',
                        value: settings.security.apiKey,
                        onChange: (e) => handleSettingChange('security', 'apiKey', e.target.value),
                        className: 'w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                      }),
                      React.createElement('button', {
                        type: 'button',
                        onClick: () => setShowApiKey(!showApiKey),
                        className: 'absolute right-3 top-3 text-gray-400 hover:text-gray-600'
                      },
                        showApiKey 
                          ? React.createElement(EyeOff, { className: 'h-5 w-5' })
                          : React.createElement(Eye, { className: 'h-5 w-5' })
                      )
                    )
                  ),
                  React.createElement('div', { className: 'space-y-4' },
                    React.createElement('label', { className: 'flex items-center' },
                      React.createElement('input', {
                        type: 'checkbox',
                        checked: settings.security.twoFactorRequired,
                        onChange: (e) => handleSettingChange('security', 'twoFactorRequired', e.target.checked),
                        className: 'h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded mr-3'
                      }),
                      React.createElement('span', { className: 'text-gray-700' }, 'Require Two-Factor Authentication')
                    )
                  )
                )
              ),

              // Notification Settings
              activeTab === 'notifications' && React.createElement(Card, null,
                React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 mb-6' }, 'Notification Settings'),
                React.createElement('div', { className: 'space-y-4' },
                  [
                    { key: 'emailNotifications', label: 'Email Notifications', description: 'Send notifications via email' },
                    { key: 'smsNotifications', label: 'SMS Notifications', description: 'Send notifications via SMS' },
                    { key: 'pushNotifications', label: 'Push Notifications', description: 'Send browser push notifications' },
                    { key: 'weeklyReports', label: 'Weekly Reports', description: 'Send weekly summary reports' },
                    { key: 'monthlyReports', label: 'Monthly Reports', description: 'Send monthly detailed reports' },
                    { key: 'systemAlerts', label: 'System Alerts', description: 'Send critical system alerts' }
                  ].map(setting =>
                    React.createElement('label', { key: setting.key, className: 'flex items-start' },
                      React.createElement('input', {
                        type: 'checkbox',
                        checked: settings.notifications[setting.key],
                        onChange: (e) => handleSettingChange('notifications', setting.key, e.target.checked),
                        className: 'h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded mt-1 mr-3'
                      }),
                      React.createElement('div', null,
                        React.createElement('div', { className: 'font-medium text-gray-900' }, setting.label),
                        React.createElement('div', { className: 'text-sm text-gray-600' }, setting.description)
                      )
                    )
                  )
                )
              ),

              // Payment Settings
              activeTab === 'payments' && React.createElement(Card, null,
                React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 mb-6' }, 'Payment Settings'),
                React.createElement('div', { className: 'space-y-6' },
                  React.createElement('div', { className: 'space-y-4' },
                    React.createElement('label', { className: 'flex items-center' },
                      React.createElement('input', {
                        type: 'checkbox',
                        checked: settings.payments.stripeEnabled,
                        onChange: (e) => handleSettingChange('payments', 'stripeEnabled', e.target.checked),
                        className: 'h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded mr-3'
                      }),
                      React.createElement('span', { className: 'text-gray-700' }, 'Enable Stripe Payments')
                    ),
                    React.createElement('label', { className: 'flex items-center' },
                      React.createElement('input', {
                        type: 'checkbox',
                        checked: settings.payments.paypalEnabled,
                        onChange: (e) => handleSettingChange('payments', 'paypalEnabled', e.target.checked),
                        className: 'h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded mr-3'
                      }),
                      React.createElement('span', { className: 'text-gray-700' }, 'Enable PayPal Payments')
                    )
                  ),
                  React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-6' },
                    React.createElement('div', null,
                      React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Processing Fee (%)'),
                      React.createElement('input', {
                        type: 'number',
                        step: '0.1',
                        value: settings.payments.processingFee,
                        onChange: (e) => handleSettingChange('payments', 'processingFee', parseFloat(e.target.value)),
                        className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                      })
                    ),
                    React.createElement('div', null,
                      React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Minimum Donation ($)'),
                      React.createElement('input', {
                        type: 'number',
                        value: settings.payments.minimumDonation,
                        onChange: (e) => handleSettingChange('payments', 'minimumDonation', parseInt(e.target.value)),
                        className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                      })
                    ),
                    React.createElement('div', null,
                      React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Maximum Donation ($)'),
                      React.createElement('input', {
                        type: 'number',
                        value: settings.payments.maximumDonation,
                        onChange: (e) => handleSettingChange('payments', 'maximumDonation', parseInt(e.target.value)),
                        className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                      })
                    )
                  )
                )
              ),

              // Campaign Settings
              activeTab === 'campaigns' && React.createElement(Card, null,
                React.createElement('h3', { className: 'text-lg font-semibold text-gray-900 mb-6' }, 'Campaign Settings'),
                React.createElement('div', { className: 'space-y-6' },
                  React.createElement('div', { className: 'space-y-4' },
                    React.createElement('label', { className: 'flex items-center' },
                      React.createElement('input', {
                        type: 'checkbox',
                        checked: settings.campaigns.autoApproval,
                        onChange: (e) => handleSettingChange('campaigns', 'autoApproval', e.target.checked),
                        className: 'h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded mr-3'
                      }),
                      React.createElement('span', { className: 'text-gray-700' }, 'Auto-approve campaigns')
                    ),
                    React.createElement('label', { className: 'flex items-center' },
                      React.createElement('input', {
                        type: 'checkbox',
                        checked: settings.campaigns.requireVerification,
                        onChange: (e) => handleSettingChange('campaigns', 'requireVerification', e.target.checked),
                        className: 'h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded mr-3'
                      }),
                      React.createElement('span', { className: 'text-gray-700' }, 'Require leader verification')
                    )
                  ),
                  React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-6' },
                    React.createElement('div', null,
                      React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Max Campaign Duration (days)'),
                      React.createElement('input', {
                        type: 'number',
                        value: settings.campaigns.maxCampaignDuration,
                        onChange: (e) => handleSettingChange('campaigns', 'maxCampaignDuration', parseInt(e.target.value)),
                        className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                      })
                    ),
                    React.createElement('div', null,
                      React.createElement('label', { className: 'block text-sm font-medium text-gray-700 mb-2' }, 'Featured Campaigns Count'),
                      React.createElement('input', {
                        type: 'number',
                        value: settings.campaigns.featuredCampaigns,
                        onChange: (e) => handleSettingChange('campaigns', 'featuredCampaigns', parseInt(e.target.value)),
                        className: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                      })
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

export default AdminSettings;