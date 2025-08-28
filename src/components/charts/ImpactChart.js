import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const ImpactChart = ({ data, title = "Impact Distribution" }) => {
  const defaultData = [
    { name: 'Education', value: 35, color: '#4F46E5' },
    { name: 'Healthcare', value: 25, color: '#3B82F6' },
    { name: 'Environment', value: 20, color: '#10B981' },
    { name: 'Disaster Relief', value: 15, color: '#F59E0B' },
    { name: 'Community', value: 5, color: '#EF4444' }
  ];

  const chartData = data || defaultData;
  const COLORS = ['#4F46E5', '#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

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
      React.createElement(PieChart, null,
        React.createElement(Pie, {
          data: chartData,
          cx: '50%',
          cy: '50%',
          innerRadius: 60,
          outerRadius: 120,
          paddingAngle: 5,
          dataKey: 'value'
        },
          chartData.map((entry, index) =>
            React.createElement(Cell, {
              key: `cell-${index}`,
              fill: COLORS[index % COLORS.length]
            })
          )
        ),
        React.createElement(Tooltip, {
          formatter: (value) => [`${value}%`, 'Share']
        }),
        React.createElement(Legend)
      )
    )
  );
};

export default ImpactChart;