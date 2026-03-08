import React, { useEffect } from 'react';
import OneSignal from 'onesignal-sdk';
import './App.css';
import TenderList from './components/TenderList';
import FilterBar from './components/FilterBar';
import SubscriptionModal from './components/SubscriptionModal';

function App() {
  useEffect(() => {
    // Initialize OneSignal
    OneSignal.init({
      appId: process.env.REACT_APP_ONESIGNAL_APP_ID,
      notificationClickHandlerMatch: 'exact',
    });

    // Request notification permission
    OneSignal.showSlidedownPrompt();
  }, []);

  return (
    <div className="App">
      <header className="app-header">
        <h1>Tenderpreneur</h1>
        <p>Government Tenders Browser</p>
      </header>
      
      <main className="app-main">
        <div className="container">
          <FilterBar />
          <TenderList />
        </div>
      </main>

      <SubscriptionModal />
      
      <footer className="app-footer">
        <p>&copy; 2024 Tenderpreneur. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
