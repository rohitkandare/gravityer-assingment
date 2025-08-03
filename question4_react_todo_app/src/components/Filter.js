import React from 'react';
import './Filter.css';

const Filter = ({ currentFilter, onFilterChange, stats }) => {
  const filters = [
    { key: 'all', label: 'All', count: stats.total },
    { key: 'pending', label: 'Pending', count: stats.pending },
    { key: 'completed', label: 'Completed', count: stats.completed }
  ];

  return (
    <div className="filter">
      <div className="filter-container">
        {filters.map((filter) => (
          <button
            key={filter.key}
            className={`filter-button ${currentFilter === filter.key ? 'active' : ''}`}
            onClick={() => onFilterChange(filter.key)}
            disabled={filter.count === 0}
          >
            <span className="filter-label">{filter.label}</span>
            <span className="filter-count">{filter.count}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Filter; 