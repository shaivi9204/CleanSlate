import React from 'react';
import { MoreHorizontalIcon } from 'lucide-react';
import { MOBILE_BAR_ITEMS, getActiveNavClass, getNavIcon } from '../config/navigation';

interface MobileNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenMenu: () => void;
}

export function MobileNav({ activeTab, setActiveTab, onOpenMenu }: MobileNavProps) {
  const isMoreActive = !MOBILE_BAR_ITEMS.some(item => item.id === activeTab);

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-purple-100 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] mobile-nav-safe">
      <div className="flex items-stretch justify-around px-1 pt-1 pb-1">
        {MOBILE_BAR_ITEMS.map(item => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center flex-1 min-w-0 py-2 px-1 rounded-xl transition-colors ${
                isActive ? 'text-purple-600' : 'text-gray-500'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className={`p-1.5 rounded-xl ${isActive ? getActiveNavClass(item.id, activeTab) : ''}`}>
                {getNavIcon(item, 20)}
              </span>
              <span className="text-[10px] font-medium mt-0.5 truncate w-full text-center">
                {item.shortLabel ?? item.label}
              </span>
            </button>
          );
        })}
        <button
          onClick={onOpenMenu}
          className={`flex flex-col items-center justify-center flex-1 min-w-0 py-2 px-1 rounded-xl transition-colors ${
            isMoreActive ? 'text-purple-600' : 'text-gray-500'
          }`}
          aria-label="More navigation options"
        >
          <span className={`p-1.5 rounded-xl ${isMoreActive ? 'bg-purple-100 text-purple-600' : ''}`}>
            <MoreHorizontalIcon size={20} />
          </span>
          <span className="text-[10px] font-medium mt-0.5">More</span>
        </button>
      </div>
    </nav>
  );
}
