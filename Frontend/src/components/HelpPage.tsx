import React, { useState } from 'react';
import { ChevronDownIcon, MessageCircleIcon, LayoutDashboardIcon, BarChartIcon } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How do I log cigarette consumption?',
    answer: 'Go to Dashboard and use the "Log Cigarette Consumption" form. Select your brand, quantity, and tap Log Cigarette. Your history and trend chart update automatically.',
  },
  {
    question: 'How do I track cravings?',
    answer: 'Scroll to "Track Your Cravings" on the Dashboard. Rate intensity, pick a trigger, note whether you resisted, and optionally add notes.',
  },
  {
    question: 'What is Buddy?',
    answer: 'Buddy is your AI quit-support assistant. Open Support Chat for motivation, craving help, or stress management. Use the quick prompts or type your own message.',
  },
  {
    question: 'Where can I see my progress?',
    answer: 'Your Dashboard shows streaks, money saved, and consumption trends. The Statistics page includes health benefits and longer-term metrics.',
  },
  {
    question: 'Do I need an account?',
    answer: 'You can explore the app as a guest, but signing in lets you save progress and sync across sessions.',
  },
];

const QUICK_LINKS = [
  { id: 'dashboard', label: 'Open Dashboard', icon: LayoutDashboardIcon, description: 'Log consumption and cravings' },
  { id: 'chatbot', label: 'Talk to Buddy', icon: MessageCircleIcon, description: 'Get support when cravings hit' },
  { id: 'stats', label: 'View Statistics', icon: BarChartIcon, description: 'See health benefits and milestones' },
];

interface HelpPageProps {
  setActiveTab: (tab: string) => void;
}

export function HelpPage({ setActiveTab }: HelpPageProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-2xl font-medium text-gray-700">Help & FAQ</h2>
        <p className="text-gray-500 mt-1">Quick answers and shortcuts to get the most from Cleanslate.</p>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {QUICK_LINKS.map(link => (
          <button
            key={link.id}
            onClick={() => setActiveTab(link.id)}
            className="text-left bg-white rounded-2xl shadow-md border border-purple-100 p-4 hover:border-sky-200 hover:shadow-lg transition-all"
          >
            <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center mb-3">
              <link.icon size={18} className="text-sky-600" />
            </div>
            <p className="font-medium text-gray-800">{link.label}</p>
            <p className="text-sm text-gray-500 mt-1">{link.description}</p>
          </button>
        ))}
      </section>

      <section className="bg-white rounded-3xl shadow-lg border border-purple-100 divide-y divide-purple-50">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={item.question}>
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-purple-50/50 transition-colors"
              >
                <span className="font-medium text-gray-800 pr-4">{item.question}</span>
                <ChevronDownIcon
                  size={18}
                  className={`text-gray-400 flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-5 text-gray-600 leading-relaxed">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
