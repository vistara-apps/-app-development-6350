import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { VideoProvider } from './contexts/VideoContext';
import { SubscriptionProvider } from './contexts/SubscriptionContext';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import Dashboard from './pages/Dashboard';
import CoursePage from './pages/CoursePage';
import VideoPage from './pages/VideoPage';
import PricingPage from './pages/PricingPage';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <VideoProvider>
        <SubscriptionProvider>
          <Router>
            <div className="min-h-screen bg-background">
              <Navbar />
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/course/:courseId" element={<CoursePage />} />
                <Route path="/video/:videoId" element={<VideoPage />} />
                <Route path="/pricing" element={<PricingPage />} />
              </Routes>
            </div>
          </Router>
        </SubscriptionProvider>
      </VideoProvider>
    </AuthProvider>
  );
}

export default App;