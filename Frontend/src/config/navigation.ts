import {
  LayoutDashboardIcon,
  CalendarIcon,
  BarChartIcon,
  SettingsIcon,
  HelpCircleIcon,
  HomeIcon,
  MessageCircleIcon,
  type LucideIcon,
} from 'lucide-react';
import { createElement } from 'react';

export interface NavItem {
  id: string;
  label: string;
  shortLabel?: string;
  icon: LucideIcon;
  group: 'primary' | 'secondary';
  showInMobileBar?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'landing', label: 'Home', shortLabel: 'Home', icon: HomeIcon, group: 'primary', showInMobileBar: true },
  { id: 'dashboard', label: 'Dashboard', shortLabel: 'Track', icon: LayoutDashboardIcon, group: 'primary', showInMobileBar: true },
  { id: 'chatbot', label: 'Support Chat', shortLabel: 'Buddy', icon: MessageCircleIcon, group: 'primary', showInMobileBar: true },
  { id: 'stats', label: 'Statistics', shortLabel: 'Stats', icon: BarChartIcon, group: 'primary', showInMobileBar: true },
  { id: 'calendar', label: 'Calendar', shortLabel: 'Calendar', icon: CalendarIcon, group: 'secondary' },
  { id: 'settings', label: 'Settings', shortLabel: 'Settings', icon: SettingsIcon, group: 'secondary' },
  { id: 'help', label: 'Help', shortLabel: 'Help', icon: HelpCircleIcon, group: 'secondary' },
];

export const MOBILE_BAR_ITEMS = NAV_ITEMS.filter(item => item.showInMobileBar);

export const PAGE_TITLES: Record<string, string> = {
  landing: 'Home',
  dashboard: 'Dashboard',
  chatbot: 'Support Chat',
  stats: 'Statistics',
  calendar: 'Calendar',
  settings: 'Settings',
  help: 'Help & FAQ',
};

export function getNavIcon(item: NavItem, size = 20) {
  return createElement(item.icon, { size });
}

export function getActiveNavClass(id: string, activeTab: string) {
  if (id !== activeTab) {
    return 'text-gray-500 hover:bg-gray-100';
  }

  if (id === 'dashboard' || id === 'settings' || id === 'help') {
    return 'bg-purple-100 text-purple-600';
  }
  if (id === 'calendar' || id === 'chatbot') {
    return 'bg-sky-100 text-sky-600';
  }
  if (id === 'stats' || id === 'landing') {
    return 'bg-pink-100 text-pink-600';
  }
  return 'bg-purple-100 text-purple-600';
}
