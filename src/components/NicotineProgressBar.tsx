import React from 'react';
interface NicotineProgressBarProps {
  nicotineAmount: number;
}
export function NicotineProgressBar({
  nicotineAmount
}: NicotineProgressBarProps) {
  // Average daily nicotine target (for reference)
  const dailyTarget = 20; // mg
  const progressPercentage = Math.min(100, nicotineAmount / dailyTarget * 100);
  return <div className="mb-6">
      <div className="flex justify-between mb-2 text-sm">
        <span className="text-gray-500">Today's Nicotine</span>
        <span className="font-medium text-sky-600">
          {nicotineAmount.toFixed(1)} mg
        </span>
      </div>
      <div className="h-4 w-full bg-sky-50 rounded-full overflow-hidden shadow-inner">
        <div className="h-full bg-gradient-to-r from-sky-400 to-purple-400 rounded-full transition-all duration-700 ease-out" style={{
        width: `${progressPercentage}%`
      }} />
      </div>
    </div>;
}