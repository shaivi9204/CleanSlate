import React, { useEffect } from 'react';
import { XIcon } from 'lucide-react';
import { NAV_ITEMS, PAGE_TITLES, getActiveNavClass, getNavIcon } from '../config/navigation';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function MobileMenu({ isOpen, onClose, activeTab, setActiveTab }: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const primaryItems = NAV_ITEMS.filter(item => item.group === 'primary');
  const secondaryItems = NAV_ITEMS.filter(item => item.group === 'secondary');

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    onClose();
  };

  return (
    <div className="md:hidden fixed inset-0 z-50">
      <button
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close menu"
      />
      <div className="absolute right-0 top-0 bottom-0 w-[min(100%,320px)] bg-white shadow-2xl flex flex-col animate-slide-in-right">
        <div className="flex items-center justify-between p-4 border-b border-purple-100">
          <div>
            <p className="text-sm text-gray-500">Navigate to</p>
            <p className="font-medium text-gray-800">{PAGE_TITLES[activeTab] ?? 'Cleanslate'}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Close menu"
          >
            <XIcon size={20} className="text-gray-600" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2 px-2">Main</p>
            <ul className="space-y-1">
              {primaryItems.map(item => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavigate(item.id)}
                    className={`flex items-center w-full px-4 py-3 rounded-xl transition-colors ${getActiveNavClass(item.id, activeTab)}`}
                  >
                    <span className="mr-3">{getNavIcon(item, 20)}</span>
                    <span className="font-medium">{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2 px-2">More</p>
            <ul className="space-y-1">
              {secondaryItems.map(item => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavigate(item.id)}
                    className={`flex items-center w-full px-4 py-3 rounded-xl transition-colors ${getActiveNavClass(item.id, activeTab)}`}
                  >
                    <span className="mr-3">{getNavIcon(item, 20)}</span>
                    <span className="font-medium">{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
