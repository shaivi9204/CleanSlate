import React, { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { DashboardContent } from './components/DashboardContent';
import { LandingPage } from './components/LandingPage';
import { ChatbotPage } from './components/ChatbotPage';
import { StatisticsPage } from './components/StatisticsPage';
export function App() {
  const [activeTab, setActiveTab] = useState('landing');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardContent />;
      case 'landing':
        return <LandingPage setActiveTab={setActiveTab} />;
      case 'chatbot':
        return <ChatbotPage />;
      case 'stats':
        return <StatisticsPage />;
      default:
        return <DashboardContent />;
    }
  };
  if (activeTab === 'landing') {
    return <div className="flex flex-col min-h-screen bg-gradient-to-br from-purple-50 via-sky-50 to-pink-50">
        {renderContent()}
      </div>;
  }
  return <div className="flex flex-col min-h-screen bg-gradient-to-br from-purple-50 via-sky-50 to-pink-50">
      <Header showLoginModal={showLoginModal} setShowLoginModal={setShowLoginModal} />
      <div className="flex flex-1 w-full">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 p-4 md:p-6 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>;
}