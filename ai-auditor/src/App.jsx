import React, { useState } from 'react';
import Navbar from './components/Navbar';
import LandingView from './components/LandingView';
import LoadingView from './components/LoadingView';
import DashboardView from './components/DashboardView';

function App() {
  // This state determines which "screen" the user sees
  const [currentView, setCurrentView] = useState('landing'); // Options: 'landing', 'loading', 'dashboard'

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <Navbar />

      <main>
        {/* 1. Show Landing Page initially */}
        {currentView === 'landing' && (
          <LandingView onStartScan={() => setCurrentView('loading')} />
        )}

        {/* 2. Show Loading Screen when scanning */}
        {currentView === 'loading' && (
          <LoadingView onComplete={() => setCurrentView('dashboard')} />
        )}

        {/* 3. Show Dashboard when done */}
        {currentView === 'dashboard' && (
          <DashboardView />
        )}
      </main>
    </div>
  );
}

export default App;