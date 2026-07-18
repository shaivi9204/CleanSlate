import React from 'react';
import { NAV_ITEMS, getActiveNavClass, getNavIcon } from '../config/navigation';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const primaryItems = NAV_ITEMS.filter(item => item.group === 'primary');
  const secondaryItems = NAV_ITEMS.filter(item => item.group === 'secondary');

  return (
    <aside className="hidden md:flex md:flex-col w-60 bg-white border-r border-purple-100 rounded-r-3xl shadow-md flex-shrink-0">
      <nav className="p-4 flex-1 overflow-y-auto">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2 px-4">Main</p>
        <ul className="space-y-1 mb-6">
          {primaryItems.map(item => (
            <li key={item.id}>
              <button
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center w-full px-4 py-3 rounded-xl transition-colors ${getActiveNavClass(item.id, activeTab)}`}
                aria-current={activeTab === item.id ? 'page' : undefined}
              >
                <span className="mr-3">{getNavIcon(item, 20)}</span>
                <span className="font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>

        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2 px-4">More</p>
        <ul className="space-y-1">
          {secondaryItems.map(item => (
            <li key={item.id}>
              <button
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center w-full px-4 py-3 rounded-xl transition-colors ${getActiveNavClass(item.id, activeTab)}`}
                aria-current={activeTab === item.id ? 'page' : undefined}
              >
                <span className="mr-3">{getNavIcon(item, 20)}</span>
                <span className="font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
