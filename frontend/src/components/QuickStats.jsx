// src/components/QuickStats.jsx
import React from 'react';

const QuickStats = () => {
  const stats = [
    {
      title: 'Current Usage',
      value: '65%',
      description: 'of monthly allocation',
      icon: 'fas fa-tint',
      color: 'bg-blue-500'
    },
    {
      title: 'Outstanding Balance',
      value: 'KES 1,250',
      description: 'Due in 15 days',
      icon: 'fas fa-file-invoice-dollar',
      color: 'bg-orange-500'
    },
    {
      title: 'Active Issues',
      value: '2',
      description: 'Needs attention',
      icon: 'fas fa-exclamation-triangle',
      color: 'bg-yellow-500'
    },
    {
      title: 'Water Quality',
      value: 'Good',
      description: 'Last checked today',
      icon: 'fas fa-vial',
      color: 'bg-green-500'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center">
            <div className={`${stat.color} rounded-lg p-3 mr-4`}>
              <i className={`${stat.icon} text-white text-lg`}></i>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs text-gray-500">{stat.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuickStats;