import React, { useState } from 'react';
import api from '../services/api';
import '../styles/SubscriptionModal.css';

function SubscriptionModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [filters, setFilters] = useState({
    categories: [],
    organs: [],
    provinces: [],
  });
  const [message, setMessage] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    
    try {
      // Get OneSignal Player ID
      const playerId = await window.OneSignal?.getUserId();
      
      if (!playerId) {
        setMessage('Please enable notifications first');
        return;
      }

      await api.post('/api/subscriptions/subscribe', {
        email,
        onesignalPlayerId: playerId,
        filters,
      });

      setMessage('Subscription successful! You will receive notifications for matching tenders.');
      setTimeout(() => {
        setIsOpen(false);
        setEmail('');
        setFilters({ categories: [], organs: [], provinces: [] });
        setMessage('');
      }, 2000);
    } catch (error) {
      setMessage('Subscription failed: ' + (error.response?.data?.error || 'Unknown error'));
    }
  };

  const toggleFilter = (type, value) => {
    setFilters(prev => ({
      ...prev,
      [type]: prev[type].includes(value)
        ? prev[type].filter(v => v !== value)
        : [...prev[type], value]
    }));
  };

  return (
    <>
      <button 
        className="subscription-btn"
        onClick={() => setIsOpen(true)}
      >
        📬 Subscribe to Notifications
      </button>

      {isOpen && (
        <div className="modal-overlay" onClick={() => setIsOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="close-btn" 
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>

            <h2>Subscribe to Tender Notifications</h2>
            <p>Get notified about new tenders matching your interests</p>

            <form onSubmit={handleSubscribe}>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="you@example.com"
                />
              </div>

              <div className="form-group">
                <label>Filter Preferences (Optional)</label>
                <p className="help-text">Select categories and organs you're interested in</p>
                
                <details>
                  <summary>Categories</summary>
                  <div className="filter-checkboxes">
                    {/* Categories will be populated from API */}
                    <label><input type="checkbox" /> Services</label>
                    <label><input type="checkbox" /> Goods</label>
                    <label><input type="checkbox" /> Works</label>
                  </div>
                </details>
              </div>

              {message && <div className={`message ${message.includes('successful') ? 'success' : 'error'}`}>{message}</div>}

              <button type="submit" className="submit-btn">
                Subscribe Now
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default SubscriptionModal;
