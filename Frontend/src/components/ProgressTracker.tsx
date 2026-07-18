import React from 'react';

interface ProgressTrackerProps {
  currentStreak: number;
  longestStreak: number;
}

export function ProgressTracker({
  currentStreak,
  longestStreak
}: ProgressTrackerProps) {
  // Calculate progress percentage based on current streak vs target of 30 days
  const progress = Math.min(100, (currentStreak / 30) * 100);
  
  return (
    <div className="space-y-4">
      <div className="mb-4">
        <div className="flex justify-between mb-2 text-sm">
          <span className="text-gray-500">Current Streak</span>
          <span className="font-medium text-purple-600">{currentStreak} {currentStreak === 1 ? 'day' : 'days'}</span>
        </div>
        <div className="h-4 w-full bg-purple-50 rounded-full overflow-hidden shadow-inner">
          <div 
            className="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full transition-all duration-700 ease-out" 
            style={{ width: `${progress}%` }} 
          />
        </div>
      </div>
      
      <div className="flex items-center justify-between px-4 py-3 bg-indigo-50 rounded-xl">
        <div className="text-sm text-indigo-900 font-medium">Longest Streak</div>
        <div className="text-lg font-bold text-indigo-600">{longestStreak} {longestStreak === 1 ? 'day' : 'days'}</div>
      </div>
    </div>
  );
}