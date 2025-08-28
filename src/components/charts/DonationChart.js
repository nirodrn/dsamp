import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const DonationChart = ({ data, title = "Donation Progress" }) => {
  const defaultData = [
    { month: 'Jan', amount: 4000 },
    { month: 'Feb', amount: 8500 },
    { month: 'Mar', amount: 12000 },
    { month: 'Apr', amount: 18000 },
    { month: 'May', amount: 25000 },
    { month: 'Jun', amount: 32000 },
  ];

  const chartData = data || defaultData;

  return React.createElement('div', {
    className: 'w-full h-80'
  },
    React.createElement('h3', {
      className: 'text-lg font-semibold text-gray-900 mb-4'
    }, title),
    React.createElement(ResponsiveContainer, {
      width: '100%',
      height: '100%'
    },
      React.createElement(LineChart, {
        data: chartData
      },
        React.createElement(CartesianGrid, { strokeDasharray: '3 3' }),
        React.createElement(XAxis, { dataKey: 'month' }),
        React.createElement(YAxis, {
          tickFormatter: (value) => `$${value.toLocaleString()}`
        }),
        React.createElement(Tooltip, {
          formatter: (value) => [`$${value.toLocaleString()}`, 'Amount']
        }),
        React.createElement(Line, {
          type: 'monotone',
          dataKey: 'amount',
          stroke: '#4F46E5',
          strokeWidth: 3,
          dot: { fill: '#4F46E5', strokeWidth: 2, r: 6 }
        })
      )
    )
  );
};

export default DonationChart;