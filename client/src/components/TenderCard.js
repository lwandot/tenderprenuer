import React from 'react';
import '../styles/TenderCard.css';

function TenderCard({ tender, onSelect }) {
  const closingDate = new Date(tender.closingDate);
  const daysRemaining = Math.ceil((closingDate - new Date()) / (1000 * 60 * 60 * 24));

  return (
    <div className="tender-card" onClick={() => onSelect(tender)}>
      <div className="tender-card-header">
        <h3>{tender.title}</h3>
        <span className={`days-badge ${daysRemaining <= 7 ? 'urgent' : ''}`}>
          {daysRemaining} days
        </span>
      </div>

      <div className="tender-card-body">
        <p className="tender-number">{tender.tenderNumber}</p>
        <p className="tender-organ">{tender.organOfState}</p>
        
        <div className="tender-tags">
          {tender.category && <span className="tag">{tender.category}</span>}
          {tender.province && <span className="tag">{tender.province}</span>}
        </div>

        <p className="tender-closing">
          <strong>Closes:</strong> {closingDate.toLocaleDateString()}
        </p>
      </div>

      <div className="tender-card-footer">
        <button className="view-btn" onClick={(e) => {
          e.stopPropagation();
          onSelect(tender);
        }}>
          View Details
        </button>
      </div>
    </div>
  );
}

export default TenderCard;
