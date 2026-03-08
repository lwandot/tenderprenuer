import React, { useState, useEffect } from 'react';
import api from '../services/api';
import TenderCard from './TenderCard';
import '../styles/TenderList.css';

function TenderList() {
  const [tenders, setTenders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({});
  const [selectedTender, setSelectedTender] = useState(null);

  const fetchTenders = async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams(window.location.search);
      const response = await api.get('/api/tenders', {
        params: {
          ...Object.fromEntries(params),
          page,
        },
      });
      setTenders(response.data.data);
      setPagination(response.data.pagination);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch tenders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTenders();
  }, []);

  const handlePageChange = (newPage) => {
    fetchTenders(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) return <div className="loading">Loading tenders...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="tender-list-container">
      <div className="tender-results">
        <h2>Active Tenders ({pagination.total})</h2>
        
        {tenders.length === 0 ? (
          <p className="no-results">No tenders found. Try adjusting your filters.</p>
        ) : (
          <>
            <div className="tender-grid">
              {tenders.map((tender) => (
                <TenderCard
                  key={tender._id}
                  tender={tender}
                  onSelect={setSelectedTender}
                />
              ))}
            </div>

            {pagination.pages > 1 && (
              <div className="pagination">
                <button
                  disabled={pagination.page === 1}
                  onClick={() => handlePageChange(pagination.page - 1)}
                >
                  Previous
                </button>
                <span>
                  Page {pagination.page} of {pagination.pages}
                </span>
                <button
                  disabled={pagination.page === pagination.pages}
                  onClick={() => handlePageChange(pagination.page + 1)}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {selectedTender && (
        <TenderDetail tender={selectedTender} onClose={() => setSelectedTender(null)} />
      )}
    </div>
  );
}

function TenderDetail({ tender, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        
        <div className="tender-detail">
          <h2>{tender.title}</h2>
          
          <section className="detail-section">
            <h3>Details</h3>
            <p><strong>Tender Number:</strong> {tender.tenderNumber}</p>
            <p><strong>Organ of State:</strong> {tender.organOfState}</p>
            <p><strong>Tender Type:</strong> {tender.tenderType}</p>
            <p><strong>Province:</strong> {tender.province}</p>
            <p><strong>Category:</strong> {tender.category}</p>
            <p><strong>Closing Date:</strong> {new Date(tender.closingDate).toLocaleDateString()}</p>
          </section>

          {tender.enquiries && (
            <section className="detail-section">
              <h3>Enquiries</h3>
              <p><strong>Contact Person:</strong> {tender.enquiries.contactPerson}</p>
              <p><strong>Email:</strong> <a href={`mailto:${tender.enquiries.email}`}>{tender.enquiries.email}</a></p>
              <p><strong>Phone:</strong> {tender.enquiries.phone}</p>
            </section>
          )}

          {tender.briefingSession?.dateTime && (
            <section className="detail-section">
              <h3>Briefing Session</h3>
              <p><strong>Date & Time:</strong> {new Date(tender.briefingSession.dateTime).toLocaleString()}</p>
              <p><strong>Venue:</strong> {tender.briefingSession.venue}</p>
            </section>
          )}

          {tender.documents && tender.documents.length > 0 && (
            <section className="detail-section">
              <h3>Documents</h3>
              <ul className="documents-list">
                {tender.documents.map((doc, idx) => (
                  <li key={idx}>
                    <a href={doc.url} target="_blank" rel="noopener noreferrer">
                      {doc.name} ({doc.fileSize})
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

export default TenderList;
