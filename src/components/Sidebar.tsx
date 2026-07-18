import React from 'react';
import { LayoutDashboardIcon, CalendarIcon, BarChartIcon, SettingsIcon, HelpCircleIcon, HomeIcon, MessageCircleIcon } from 'lucide-react';
interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}
export function Sidebar({
  activeTab,
  setActiveTab
}: SidebarProps) {
  const navItems = [{
    id: 'landing',
    label: 'Home',
    icon: <HomeIcon size={20} />
  }, {
    id: 'dashboard',
    label: 'Dashboard',
    icon: <LayoutDashboardIcon size={20} />
  }, {
    id: 'chatbot',
    label: 'Support Chat',
    icon: <MessageCircleIcon size={20} />
  }, {
    id: 'stats',
    label: 'Statistics',
    icon: <BarChartIcon size={20} />
  }, {
    id: 'calendar',
    label: 'Calendar',
    icon: <CalendarIcon size={20} />
  }, {
    id: 'settings',
    label: 'Settings',
    icon: <SettingsIcon size={20} />
  }, {
    id: 'help',
    label: 'Help',
    icon: <HelpCircleIcon size={20} />
  }];
  const getActiveClass = (id: string) => {
    if (id === activeTab) {
      if (id === 'dashboard' || id === 'settings' || id === 'help') {
        return 'bg-purple-100 text-purple-600';
      } else if (id === 'calendar' || id === 'chatbot') {
        return 'bg-sky-100 text-sky-600';
      } else if (id === 'stats' || id === 'landing') {
        return 'bg-pink-100 text-pink-600';
      }
      return 'bg-purple-100 text-purple-600';
    }
    return 'text-gray-500 hover:bg-gray-100';
  };
  return <aside className="hidden md:block w-60 bg-white border-r border-purple-100 rounded-r-3xl shadow-md">
      <nav className="p-4">
        <ul className="space-y-2">
          {navItems.map(item => <li key={item.id}>
              <button onClick={() => setActiveTab(item.id)} className={`flex items-center w-full px-4 py-3 rounded-xl transition-colors ${getActiveClass(item.id)}`}>
                <span className="mr-3">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </button>
            </li>)}
        </ul>
      </nav>
    </aside>;
}