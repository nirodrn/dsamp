import React, { useState } from 'react';
import { Download, Calendar, TrendingUp, Users, Target, DollarSign, Filter, Globe } from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import Card from '../../components/common/Card';
import DonationChart from '../../components/charts/DonationChart';
import ImpactChart from '../../components/charts/ImpactChart';

const ImpactReports = () => {
  const [dateRange, setDateRange] = useState('last-12-months');
  const [reportType, setReportType] = useState('overview');

  const impactStats = {
    totalImpact: 2500000,
    livesImpacted: 125000,
    projectsCompleted: 450,
    countriesReached: 35,
    successRate: 94.2,
    sustainabilityScore: 87
  };

  const categoryImpact = [
    { category: 'Education', amount: 875000, projects: 120, beneficiaries: 45000, percentage: 35 },
    { category: 'Healthcare', amount: 625000, projects: 85, beneficiaries: 32000, percentage: 25 },
    { category: 'Water & Sanitation', amount: 500000, projects: 95, beneficiaries: 28000, percentage: 20 },
    { category: 'Disaster Relief', amount: 375000, projects: 75, beneficiaries: 15000, percentage: 15 },
    { category: 'Environment', amount: 125000, projects: 75, beneficiaries: 5000, percentage: 5 }
  ];

  const regionalImpact = [
    { region: 'Sub-Saharan Africa', projects: 180, amount: 950000, beneficiaries: 48000 },
    { region: 'South Asia', projects: 125, amount: 720000, beneficiaries: 35000 },
    { region: 'Latin America', projects: 85, amount: 480000, beneficiaries: 22000 },
    { region: 'Southeast Asia', projects: 60, amount: 350000, beneficiaries: 20000 }
  ];

  const monthlyImpact = [
    { month: 'Jan', beneficiaries: 8500, projects: 35 },
    { month: 'Feb', beneficiaries: 9200, projects: 38 },
    { month: 'Mar', beneficiaries: 10800, projects: 42 },
    { month: 'Apr', beneficiaries: 11500, projects: 45 },
    { month: 'May', beneficiaries: 12200, projects: 48 },
    { month: 'Jun', beneficiaries: 13000, projects: 52 }
  ];

  const successStories = [
    {
      title: 'Clean Water Access - Kenya',
      description: 'Provided clean water to 15 villages, serving 3,000 people daily',
      impact: '3,000 people served',
      amount: '$45,000',
      image: 'https://images.pexels.com/photos/1125135/pexels-photo-1125135.jpeg?w=300&h=200&fit=crop'
    },
    {
      title: 'School Construction - India',
      description: 'Built 5 schools providing education to 1,200 children',
      impact: '1,200 children educated',
      amount: '$120,000',
      image: 'https://images.pexels.com/photos/5088017/pexels-photo-5088017.jpeg?w=300&h=200&fit=crop'
    },
    {
      title: 'Medical Clinic - Philippines',
      description: 'Established mobile clinics serving remote communities',
      impact: '5,000 patients treated',
      amount: '$75,000',
      image: 'https://images.pexels.com/photos/4033148/pexels-photo-4033148.jpeg?w=300&h=200&fit=crop'
    }
  ];

  return React.createElement('div', { className: 'min-h-screen bg-gray-50' },
    React.createElement(Navbar),
    
    React.createElement('div', { className: 'flex' },
      React.createElement(Sidebar),
      
      React.createElement('main', { className: 'flex-1 p-8' },
        React.createElement('div', { className: 'max-w-7xl mx-auto' },
          // Header
          React.createElement('div', { className: 'flex items-center justify-between mb-8' },
            React.createElement('div', null,
              React.createElement('h1', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 'Impact Reports'),
              React.createElement('p', { className: 'text-gray-600' }, 'Comprehensive analysis of platform impact and outcomes')
            ),
            React.createElement('button', { className: 'btn-primary flex items-center' },
              React.createElement(Download, { className: 'h-4 w-4 mr-2' }),
              'Export Report'
            )
          ),

          // Filters
          React.createElement(Card, { className: 'mb-8' },
            React.createElement('div', { className: 'flex flex-wrap items-center gap-4' },
              React.createElement('div', { className: 'flex items-center space-x-2' },
                React.createElement(Calendar, { className: 'h-5 w-5 text-gray-500' }),
                React.createElement('select', {
                  value: dateRange,
                  onChange: (e) => setDateRange(e.target.value),
                  className: 'px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                },
                  React.createElement('option', { value: 'last-3-months' }, 'Last 3 Months'),
                  React.createElement('option', { value: 'last-6-months' }, 'Last 6 Months'),
                  React.createElement('option', { value: 'last-12-months' }, 'Last 12 Months'),
                  React.createElement('option', { value: 'all-time' }, 'All Time')
                )
              ),
              React.createElement('div', { className: 'flex items-center space-x-2' },
                React.createElement(Filter, { className: 'h-5 w-5 text-gray-500' }),
                React.createElement('select', {
                  value: reportType,
                  onChange: (e) => setReportType(e.target.value),
                  className: 'px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary'
                },
                  React.createElement('option', { value: 'overview' }, 'Overview'),
                  React.createElement('option', { value: 'category' }, 'By Category'),
                  React.createElement('option', { value: 'region' }, 'By Region'),
                  React.createElement('option', { value: 'timeline' }, 'Timeline')
                )
              )
            )
          ),

          // Impact Stats
          React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8' },
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(DollarSign, { className: 'h-12 w-12 text-primary' })
              ),
              React.createElement('div', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 
                `$${(impactStats.totalImpact / 1000000).toFixed(1)}M`
              ),
              React.createElement('div', { className: 'text-gray-600 mb-2' }, 'Total Impact Value'),
              React.createElement('div', { className: 'text-green-600 text-sm' }, '+18% this year')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Users, { className: 'h-12 w-12 text-secondary' })
              ),
              React.createElement('div', { className: 'text-3xl font-bold text-gray-900 mb-2' }, 
                `${(impactStats.livesImpacted / 1000).toFixed(0)}K`
              ),
              React.createElement('div', { className: 'text-gray-600 mb-2' }, 'Lives Impacted'),
              React.createElement('div', { className: 'text-green-600 text-sm' }, '+25% this year')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Target, { className: 'h-12 w-12 text-accent' })
              ),
              React.createElement('div', { className: 'text-3xl font-bold text-gray-900 mb-2' }, impactStats.projectsCompleted),
              React.createElement('div', { className: 'text-gray-600 mb-2' }, 'Projects Completed'),
              React.createElement('div', { className: 'text-green-600 text-sm' }, '+32 this quarter')
            ),
            React.createElement(Card, { className: 'text-center' },
              React.createElement('div', { className: 'flex justify-center mb-4' },
                React.createElement(Globe, { className: 'h-12 w-12 text-warning' })
              ),
              React.createElement('div', { className: 'text-3xl font-bold text-gray-900 mb-2' }, impactStats.countriesReached),
              React.createElement('div', { className: 'text-gray-600 mb-2' }, 'Countries Reached'),
              React.createElement('div', { className: 'text-green-600 text-sm' }, '+3 new countries')
            )
          ),

          // Charts Section
          React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8' },
            React.createElement(Card, null,
              React.createElement(DonationChart, { 
                title: 'Monthly Impact Growth',
                data: monthlyImpact.map(item => ({ month: item.month, amount: item.beneficiaries }))
              })
            ),
            React.createElement(Card, null,
              React.createElement(ImpactChart, { 
                title: 'Impact by Category',
                data: categoryImpact.map(item => ({ 
                  name: item.category, 
                  value: item.percentage, 
                  color: ['#4F46E5', '#3B82F6', '#10B981', '#F59E0B', '#EF4444'][categoryImpact.indexOf(item)]
                }))
              })
            )
          ),

          // Category Impact Breakdown
          React.createElement(Card, { className: 'mb-8' },
            React.createElement('h3', { className: 'text-xl font-semibold text-gray-900 mb-6' }, 'Impact by Category'),
            React.createElement('div', { className: 'space-y-6' },
              categoryImpact.map((category, index) =>
                React.createElement('div', { key: index, className: 'border border-gray-200 rounded-lg p-6' },
                  React.createElement('div', { className: 'flex items-center justify-between mb-4' },
                    React.createElement('h4', { className: 'text-lg font-semibold text-gray-900' }, category.category),
                    React.createElement('span', { className: 'text-2xl font-bold text-primary' }, 
                      `${category.percentage}%`
                    )
                  ),
                  React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-4 mb-4' },
                    React.createElement('div', { className: 'text-center' },
                      React.createElement('div', { className: 'text-xl font-bold text-gray-900' }, 
                        `$${category.amount.toLocaleString()}`
                      ),
                      React.createElement('div', { className: 'text-gray-600 text-sm' }, 'Total Investment')
                    ),
                    React.createElement('div', { className: 'text-center' },
                      React.createElement('div', { className: 'text-xl font-bold text-gray-900' }, category.projects),
                      React.createElement('div', { className: 'text-gray-600 text-sm' }, 'Projects')
                    ),
                    React.createElement('div', { className: 'text-center' },
                      React.createElement('div', { className: 'text-xl font-bold text-gray-900' }, 
                        category.beneficiaries.toLocaleString()
                      ),
                      React.createElement('div', { className: 'text-gray-600 text-sm' }, 'Beneficiaries')
                    )
                  ),
                  React.createElement('div', { className: 'w-full bg-gray-200 rounded-full h-3' },
                    React.createElement('div', {
                      className: 'h-3 rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-500',
                      style: { width: `${category.percentage}%` }
                    })
                  )
                )
              )
            )
          ),

          // Regional Impact
          React.createElement(Card, { className: 'mb-8' },
            React.createElement('h3', { className: 'text-xl font-semibold text-gray-900 mb-6' }, 'Regional Impact'),
            React.createElement('div', { className: 'overflow-x-auto' },
              React.createElement('table', { className: 'w-full' },
                React.createElement('thead', null,
                  React.createElement('tr', { className: 'border-b border-gray-200' },
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Region'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Projects'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Investment'),
                    React.createElement('th', { className: 'text-left py-4 px-4 font-semibold text-gray-900' }, 'Beneficiaries')
                  )
                ),
                React.createElement('tbody', null,
                  regionalImpact.map((region, index) =>
                    React.createElement('tr', {
                      key: index,
                      className: 'border-b border-gray-100 hover:bg-gray-50 transition-colors'
                    },
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'font-medium text-gray-900' }, region.region)
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'text-gray-900' }, region.projects)
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'font-semibold text-primary' }, 
                          `$${region.amount.toLocaleString()}`
                        )
                      ),
                      React.createElement('td', { className: 'py-4 px-4' },
                        React.createElement('div', { className: 'text-gray-900' }, 
                          region.beneficiaries.toLocaleString()
                        )
                      )
                    )
                  )
                )
              )
            )
          ),

          // Success Stories
          React.createElement(Card, null,
            React.createElement('h3', { className: 'text-xl font-semibold text-gray-900 mb-6' }, 'Success Stories'),
            React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' },
              successStories.map((story, index) =>
                React.createElement('div', { key: index, className: 'border border-gray-200 rounded-lg p-4' },
                  React.createElement('img', {
                    src: story.image,
                    alt: story.title,
                    className: 'w-full h-32 object-cover rounded-lg mb-4'
                  }),
                  React.createElement('h4', { className: 'text-lg font-semibold text-gray-900 mb-2' }, story.title),
                  React.createElement('p', { className: 'text-gray-600 mb-4' }, story.description),
                  React.createElement('div', { className: 'flex justify-between items-center pt-4 border-t border-gray-100' },
                    React.createElement('div', null,
                      React.createElement('div', { className: 'text-sm text-gray-500' }, 'Impact'),
                      React.createElement('div', { className: 'font-medium text-gray-900' }, story.impact)
                    ),
                    React.createElement('div', { className: 'text-right' },
                      React.createElement('div', { className: 'text-sm text-gray-500' }, 'Investment'),
                      React.createElement('div', { className: 'font-medium text-primary' }, story.amount)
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

export default ImpactReports;