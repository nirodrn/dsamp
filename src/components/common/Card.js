import React from 'react';

const Card = ({ children, className = '', hover = true, padding = 'p-6' }) => {
  const baseClasses = `bg-white rounded-xl shadow-lg ${padding} transition-all duration-300`;
  const hoverClasses = hover ? 'hover:shadow-xl' : '';
  
  return React.createElement('div', {
    className: `${baseClasses} ${hoverClasses} ${className}`
  }, children);
};

export default Card;