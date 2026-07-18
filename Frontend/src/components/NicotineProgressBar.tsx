import React from 'react';

interface NicotineProgressBarProps {
  percentage: number;
}

export function NicotineProgressBar({
  percentage
}: NicotineProgressBarProps) {
  return (
    <div className="mb-6">
      <div className="flex justify-between mb-2 text-sm">
        <span className="text-gray-500">Progress Towards Goal</span>
        <span className="font-medium text-sky-600">
          {Math.round(percentage)}%
        </span>
      </div>
      <div className="h-4 w-full bg-sky-50 rounded-full overflow-hidden shadow-inner">
        <div 
          className="h-full bg-gradient-to-r from-sky-400 to-purple-400 rounded-full transition-all duration-700 ease-out" 
          style={{ width: `${percentage}%` }} 
        />
      </div>
    </div>
  );
}