import React from 'react';
import { BellIcon, UserIcon, LogOutIcon, MenuIcon } from 'lucide-react';
import { LoginRegisterModal } from './auth/LoginRegisterModal';
import { useAuth } from '../context/AuthContext';
import { PAGE_TITLES } from '../config/navigation';

interface HeaderProps {
  showLoginModal: boolean;
  setShowLoginModal: (show: boolean) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenMobileMenu: () => void;
}

export function Header({
  showLoginModal,
  setShowLoginModal,
  activeTab,
  setActiveTab,
  onOpenMobileMenu,
}: HeaderProps) {
  const { user, isAuthenticated, logout } = useAuth();

  const handleAuth = () => {
    if (!isAuthenticated) {
      setShowLoginModal(true);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur-md shadow-md px-4 md:px-6 py-3 flex justify-between items-center rounded-b-3xl border-b border-pink-100">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onOpenMobileMenu}
            className="md:hidden p-2 -ml-2 rounded-full hover:bg-purple-50 transition-colors"
            aria-label="Open navigation menu"
          >
            <MenuIcon size={22} className="text-gray-600" />
          </button>
          <button
            onClick={() => setActiveTab('landing')}
            className="flex items-center min-w-0 hover:opacity-80 transition-opacity"
          >
            <div className="h-8 w-8 rounded-full bg-gradient-to-r from-purple-400 via-sky-400 to-pink-400 flex items-center justify-center mr-3 flex-shrink-0">
              <span className="text-white font-bold text-sm">CS</span>
            </div>
            <div className="min-w-0 text-left">
              <h1 className="text-lg md:text-xl font-medium text-gray-700 truncate">Cleanslate</h1>
              <p className="text-xs text-gray-400 truncate hidden sm:block">
                {PAGE_TITLES[activeTab] ?? 'Dashboard'}
              </p>
            </div>
          </button>
        </div>

        <div className="flex items-center space-x-2 md:space-x-4 flex-shrink-0">
          <button
            className="p-2 rounded-full hover:bg-pink-50 transition-colors"
            aria-label="Notifications"
          >
            <BellIcon size={20} className="text-gray-500" />
          </button>

          {isAuthenticated ? (
            <div className="flex items-center space-x-2 md:space-x-3">
              <span className="text-sm text-gray-600 hidden lg:inline">
                Welcome, {user?.username}
              </span>
              <button
                className="p-2 rounded-full hover:bg-pink-50 transition-colors"
                onClick={logout}
                aria-label="Sign out"
              >
                <LogOutIcon size={18} className="text-gray-500" />
              </button>
              <div className="w-8 h-8 rounded-full bg-purple-200 flex items-center justify-center text-purple-700 font-medium">
                {user?.username.charAt(0).toUpperCase()}
              </div>
            </div>
          ) : (
            <button
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-50 hover:bg-purple-100 transition-colors"
              onClick={handleAuth}
            >
              <UserIcon size={16} className="text-purple-600" />
              <span className="text-sm font-medium text-purple-600 hidden sm:inline">Sign in</span>
            </button>
          )}
        </div>
      </header>
      <LoginRegisterModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
    </>
  );
}
