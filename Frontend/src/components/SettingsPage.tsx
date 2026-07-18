import React from 'react';
import { UserIcon, LogOutIcon, BellIcon, ShieldIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface SettingsPageProps {
  onSignIn: () => void;
}

export function SettingsPage({ onSignIn }: SettingsPageProps) {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="text-2xl font-medium text-gray-700">Settings</h2>
        <p className="text-gray-500 mt-1">Manage your account and preferences.</p>
      </div>

      <section className="bg-white rounded-3xl shadow-lg border border-purple-100 overflow-hidden">
        <div className="p-6 border-b border-purple-50">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 flex items-center justify-center text-white text-xl font-semibold">
              {isAuthenticated ? user?.username.charAt(0).toUpperCase() : '?'}
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-800">
                {isAuthenticated ? user?.username : 'Guest'}
              </h3>
              <p className="text-sm text-gray-500">
                {isAuthenticated ? user?.email : 'Sign in to sync your progress across devices'}
              </p>
            </div>
          </div>
        </div>

        {isAuthenticated && user && (
          <div className="p-6 space-y-4 border-b border-purple-50">
            <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Profile</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-purple-50 rounded-xl p-4">
                <p className="text-sm text-gray-500">Avg. cigarettes/day</p>
                <p className="text-lg font-medium text-gray-800">
                  {user.avg_cigarettes_per_day ?? 'Not set'}
                </p>
              </div>
              <div className="bg-purple-50 rounded-xl p-4">
                <p className="text-sm text-gray-500">Cost per cigarette</p>
                <p className="text-lg font-medium text-gray-800">
                  {user.cigarette_cost != null ? `₹${user.cigarette_cost}` : 'Not set'}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="p-6 space-y-3">
          {!isAuthenticated ? (
            <button
              onClick={onSignIn}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-sky-400 text-white font-medium hover:shadow-md transition-all"
            >
              <UserIcon size={18} />
              Sign in or create account
            </button>
          ) : (
            <button
              onClick={logout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOutIcon size={18} />
              Sign out
            </button>
          )}
        </div>
      </section>

      <section className="bg-white rounded-3xl shadow-lg border border-purple-100 p-6 space-y-4">
        <h3 className="text-lg font-medium text-gray-700">Preferences</h3>
        <div className="flex items-center justify-between py-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center">
              <BellIcon size={18} className="text-sky-600" />
            </div>
            <div>
              <p className="font-medium text-gray-700">Reminders</p>
              <p className="text-sm text-gray-500">Daily check-in notifications</p>
            </div>
          </div>
          <span className="text-xs font-medium text-sky-600 bg-sky-50 px-2 py-1 rounded-full">Coming soon</span>
        </div>
        <div className="flex items-center justify-between py-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
              <ShieldIcon size={18} className="text-purple-600" />
            </div>
            <div>
              <p className="font-medium text-gray-700">Privacy</p>
              <p className="text-sm text-gray-500">Your data stays on your account</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
