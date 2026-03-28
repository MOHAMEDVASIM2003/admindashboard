import React from 'react';
import '../Styles/DashboardCard.css';

function DashboardCard({ title, card, value, change, color, down }) {
  return (
    <div className={`dashboard-card ${color}`}>
      <div className="titwithicon">
        <p className="card-title">{title}</p>
        <img className="imgs" src={card} alt={`${title} icon`} />
      </div>
      <div className="card-value">{value}</div>
      <div className={`card-change ${down ? 'down-text' : ''}`}>{change}</div>
    </div>
  );
}

export default DashboardCard;