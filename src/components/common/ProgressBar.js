import React from 'react';

const ProgressBar = ({ 
  current, 
  target, 
  showLabels = true, 
  showPercentage = true,
  size = 'medium',
  color = 'primary'
}) => {
  const percentage = Math.min((current / target) * 100, 100);
  
  const sizeClasses = {
    small: 'h-2',
    medium: 'h-3',
    large: 'h-4'
  };
  
  const colorClasses = {
    primary: 'bg-gradient-to-r from-primary to-secondary',
    accent: 'bg-gradient-to-r from-accent to-green-400',
    warning: 'bg-gradient-to-r from-warning to-orange-400'
  };

  return React.createElement('div', {
    className: 'w-full'
  },
    showLabels && React.createElement('div', {
      className: 'flex justify-between items-center mb-2'
    },
      React.createElement('span', {
        className: 'text-sm font-medium text-gray-700'
      }, `$${current.toLocaleString()}`),
      React.createElement('span', {
        className: 'text-sm text-gray-500'
      }, `Goal: $${target.toLocaleString()}`)
    ),
    React.createElement('div', {
      className: `w-full bg-gray-200 rounded-full ${sizeClasses[size]}`
    },
      React.createElement('div', {
        className: `${sizeClasses[size]} rounded-full transition-all duration-500 ${colorClasses[color]}`,
        style: { width: `${percentage}%` }
      })
    ),
    showPercentage && React.createElement('div', {
      className: 'mt-2 text-right'
    },
      React.createElement('span', {
        className: 'text-sm font-semibold text-primary'
      }, `${percentage.toFixed(1)}% funded`)
    )
  );
};

export default ProgressBar;