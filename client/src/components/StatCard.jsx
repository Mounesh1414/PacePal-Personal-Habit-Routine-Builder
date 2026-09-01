import React from 'react';

const StatCard = ({ title, value, unit, icon }) => {
  return (
    <div className="stat-card">
      <h3>{title}</h3>
      <div className="stat-value">{icon} {value}</div>
      {unit && <div className="stat-unit">{unit}</div>}
    </div>
  );
};

export default StatCard;
