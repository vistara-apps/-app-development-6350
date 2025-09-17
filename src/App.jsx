import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import VideoLibrary from './components/VideoLibrary';
import CourseBuilder from './components/CourseBuilder';
import Analytics from './components/Analytics';
import Billing from './components/Billing';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'videos':
        return <VideoLibrary />;
      case 'courses':
        return <CourseBuilder />;
      case 'analytics':
        return <Analytics />;
      case 'billing':
        return <Billing />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppProvider>
      <div className="min-h-screen bg-bg">
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main>
          {renderActiveComponent()}
        </main>
      </div>
    </AppProvider>
  );
}

export default App;