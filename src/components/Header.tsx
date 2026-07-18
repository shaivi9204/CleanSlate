import React from 'react';
import { BellIcon, UserIcon } from 'lucide-react';
import { LoginRegisterModal } from './auth/LoginRegisterModal';
interface HeaderProps {
  showLoginModal: boolean;
  setShowLoginModal: (show: boolean) => void;
}
export function Header({
  showLoginModal,
  setShowLoginModal
}: HeaderProps) {
  return <>
      <header className="w-full bg-white shadow-md px-4 md:px-6 py-3 flex justify-between items-center rounded-b-3xl border-b border-pink-100">
        <div className="flex items-center">
          <div className="h-8 w-8 rounded-full bg-gradient-to-r from-purple-400 via-sky-400 to-pink-400 flex items-center justify-center mr-3">
            <span className="text-white font-bold text-sm">CS</span>
          </div>
          <h1 className="text-xl font-medium text-gray-700">Cleanslate</h1>
        </div>
        <div className="flex items-center space-x-4">
          <button className="p-2 rounded-full hover:bg-pink-50 transition-colors">
            <BellIcon size={20} className="text-gray-500" />
          </button>
          <button className="flex items-center" onClick={() => setShowLoginModal(true)}>
            <div className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center hover:bg-purple-100 transition-colors">
              <UserIcon size={16} className="text-purple-600" />
            </div>
          </button>
        </div>
      </header>
      <LoginRegisterModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
    </>;
}