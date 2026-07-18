import React from 'react';
import { CalendarIcon, CheckCircle2Icon, FlameIcon } from 'lucide-react';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

interface CalendarPageProps {
  setActiveTab: (tab: string) => void;
}

export function CalendarPage({ setActiveTab }: CalendarPageProps) {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const monthName = today.toLocaleString('default', { month: 'long', year: 'numeric' });
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const currentDay = today.getDate();

  const cells: Array<number | null> = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const tips = [
    'Log cravings as they happen for better trigger insights.',
    'Celebrate small wins — every resisted craving counts.',
    'Check in with Buddy when stress feels overwhelming.',
  ];

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-2xl font-medium text-gray-700">Calendar</h2>
        <p className="text-gray-500 mt-1">Track your quit journey day by day.</p>
      </div>

      <section className="bg-white rounded-3xl shadow-lg border border-sky-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center">
              <CalendarIcon size={20} className="text-sky-600" />
            </div>
            <h3 className="text-lg font-medium text-gray-800">{monthName}</h3>
          </div>
          <span className="text-sm text-sky-600 bg-sky-50 px-3 py-1 rounded-full font-medium">
            Day {currentDay} of your journey
          </span>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-2">
          {WEEKDAYS.map(day => (
            <div key={day} className="text-center text-xs font-semibold text-gray-400 py-1">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {cells.map((day, index) => {
            if (day === null) {
              return <div key={`empty-${index}`} className="aspect-square" />;
            }

            const isToday = day === currentDay;
            const isPast = day < currentDay;

            return (
              <div
                key={day}
                className={`aspect-square rounded-xl flex flex-col items-center justify-center text-sm transition-colors ${
                  isToday
                    ? 'bg-gradient-to-br from-sky-400 to-emerald-400 text-white font-semibold shadow-md'
                    : isPast
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                      : 'bg-gray-50 text-gray-400'
                }`}
              >
                {day}
                {isPast && !isToday && (
                  <CheckCircle2Icon size={10} className="mt-0.5 opacity-60" />
                )}
              </div>
            );
          })}
        </div>

        <p className="text-xs text-gray-500 mt-4 text-center">
          Past days represent your tracking window. Log activity on the Dashboard to keep your streak going.
        </p>
      </section>

      <section className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-3xl border border-purple-100 p-6">
        <div className="flex items-center gap-3 mb-4">
          <FlameIcon size={20} className="text-pink-500" />
          <h3 className="text-lg font-medium text-gray-800">Daily tips</h3>
        </div>
        <ul className="space-y-3">
          {tips.map(tip => (
            <li key={tip} className="flex items-start gap-2 text-gray-600">
              <span className="text-pink-400 mt-1">•</span>
              {tip}
            </li>
          ))}
        </ul>
        <button
          onClick={() => setActiveTab('dashboard')}
          className="mt-5 px-5 py-2.5 bg-white text-sky-600 font-medium rounded-full border border-sky-200 hover:shadow-md transition-all"
        >
          Go to Dashboard
        </button>
      </section>
    </div>
  );
}
