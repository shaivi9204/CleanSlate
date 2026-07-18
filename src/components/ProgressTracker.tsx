import React from 'react';
interface ProgressTrackerProps {
  progress: number;
}
export function ProgressTracker({
  progress
}: ProgressTrackerProps) {
  return <div className="mb-6">
      <div className="flex justify-between mb-2 text-sm">
        <span className="text-gray-500">Reduction Progress</span>
        <span className="font-medium text-purple-600">{progress}%</span>
      </div>
      <div className="h-4 w-full bg-purple-50 rounded-full overflow-hidden shadow-inner">
        <div className="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full transition-all duration-700 ease-out" style={{
        width: `${progress}%`
      }} />
      </div>
    </div>;
}