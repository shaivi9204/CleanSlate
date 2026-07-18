import React, { useState } from 'react';
import { XIcon } from 'lucide-react';
import { LoginForm } from './LoginForm';
import { RegisterForm } from './RegisterForm';
interface LoginRegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
}
export function LoginRegisterModal({
  isOpen,
  onClose
}: LoginRegisterModalProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  if (!isOpen) return null;
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden relative animate-fadeIn">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100">
          <XIcon size={20} className="text-gray-500" />
        </button>
        <div className="flex border-b border-gray-100">
          <button className={`flex-1 py-4 text-center font-medium transition-colors ${activeTab === 'login' ? 'text-purple-600 border-b-2 border-purple-500' : 'text-gray-500 hover:text-gray-700'}`} onClick={() => setActiveTab('login')}>
            Log In
          </button>
          <button className={`flex-1 py-4 text-center font-medium transition-colors ${activeTab === 'register' ? 'text-purple-600 border-b-2 border-purple-500' : 'text-gray-500 hover:text-gray-700'}`} onClick={() => setActiveTab('register')}>
            Register
          </button>
        </div>
        <div className="p-6">
          {activeTab === 'login' ? <LoginForm onClose={onClose} /> : <RegisterForm onClose={onClose} />}
        </div>
      </div>
    </div>;
}