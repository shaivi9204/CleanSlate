import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { MobileNav } from './components/MobileNav';
import { MobileMenu } from './components/MobileMenu';
import { DashboardContent } from './components/DashboardContent';
import { LandingPage } from './components/LandingPage';
import { ChatbotPage } from './components/ChatbotPage';
import { StatisticsPage } from './components/StatisticsPage';
import { CalendarPage } from './components/CalendarPage';
import { SettingsPage } from './components/SettingsPage';
import { HelpPage } from './components/HelpPage';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { PAGE_TITLES } from './config/navigation';

const VALID_TABS = new Set(Object.keys(PAGE_TITLES));

function getInitialTab() {
  const saved = sessionStorage.getItem('cleanslate-active-tab');
  return saved && VALID_TABS.has(saved) ? saved : 'landing';
}

export function App() {
  const [activeTab, setActiveTab] = useState(getInitialTab);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  useEffect(() => {
    sessionStorage.setItem('cleanslate-active-tab', activeTab);
  }, [activeTab]);

  const handleSignIn = () => {
    setActiveTab('dashboard');
    setShowLoginModal(true);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <ProtectedRoute>
            <DashboardContent />
          </ProtectedRoute>
        );
      case 'landing':
        return <LandingPage setActiveTab={setActiveTab} onSignIn={handleSignIn} />;
      case 'chatbot':
        return (
          <ProtectedRoute>
            <ChatbotPage />
          </ProtectedRoute>
        );
      case 'stats':
        return (
          <ProtectedRoute>
            <StatisticsPage />
          </ProtectedRoute>
        );
      case 'calendar':
        return (
          <ProtectedRoute>
            <CalendarPage setActiveTab={setActiveTab} />
          </ProtectedRoute>
        );
      case 'settings':
        return (
          <ProtectedRoute>
            <SettingsPage onSignIn={() => setShowLoginModal(true)} />
          </ProtectedRoute>
        );
      case 'help':
        return (
          <ProtectedRoute>
            <HelpPage setActiveTab={setActiveTab} />
          </ProtectedRoute>
        );
      default:
        return <LandingPage setActiveTab={setActiveTab} onSignIn={handleSignIn} />;
    }
  };

  if (activeTab === 'landing') {
    return (
      <AuthProvider>
        <div className="flex flex-col min-h-screen bg-gradient-to-br from-purple-50 via-sky-50 to-pink-50">
          {renderContent()}
        </div>
      </AuthProvider>
    );
  }

  return (
    <AuthProvider>
      <div className="flex flex-col min-h-screen bg-gradient-to-br from-purple-50 via-sky-50 to-pink-50">
        <Header
          showLoginModal={showLoginModal}
          setShowLoginModal={setShowLoginModal}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenMobileMenu={() => setShowMobileMenu(true)}
        />
        <div className="flex flex-1 w-full min-h-0">
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
          <main className="flex-1 p-4 md:p-6 overflow-y-auto pb-24 md:pb-6 scroll-smooth">
            <div className="max-w-6xl mx-auto">
              {renderContent()}
            </div>
          </main>
        </div>
        <MobileNav
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenMenu={() => setShowMobileMenu(true)}
        />
        <MobileMenu
          isOpen={showMobileMenu}
          onClose={() => setShowMobileMenu(false)}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      </div>
    </AuthProvider>
  );
}
