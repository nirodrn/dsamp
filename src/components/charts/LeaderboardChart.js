import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const LeaderboardChart = ({ data, title = "Top Donors" }) => {
  const defaultData = [
    { name: 'John D.', amount: 15000, rank: 1 },
    { name: 'Sarah M.', amount: 12500, rank: 2 },
    { name: 'Mike R.', amount: 10200, rank: 3 },
    { name: 'Lisa K.', amount: 8900, rank: 4 },
    { name: 'David L.', amount: 7500, rank: 5 },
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
      React.createElement(BarChart, {
        data: chartData,
        margin: { top: 20, right: 30, left: 20, bottom: 5 }
      },
        React.createElement(CartesianGrid, { strokeDasharray: '3 3' }),
        React.createElement(XAxis, { dataKey: 'name' }),
        React.createElement(YAxis, {
          tickFormatter: (value) => `$${value.toLocaleString()}`
        }),
        React.createElement(Tooltip, {
          formatter: (value) => [`$${value.toLocaleString()}`, 'Total Donated']
        }),
        React.createElement(Bar, {
          dataKey: 'amount',
          fill: '#4F46E5',
          radius: [4, 4, 0, 0]
        })
      )
    )
  );
};

export default LeaderboardChart;