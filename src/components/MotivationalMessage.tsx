import React from 'react';
import { Sparkles } from 'lucide-react';
interface MotivationalMessageProps {
  progress: number;
}
export function MotivationalMessage({
  progress
}: MotivationalMessageProps) {
  const getMessage = () => {
    if (progress >= 75) {
      return "Amazing progress! You're almost there!";
    } else if (progress >= 50) {
      return "You're doing great! Keep going!";
    } else if (progress >= 25) {
      return 'Good job on your progress so far!';
    } else {
      return "Every small step counts. You've got this!";
    }
  };
  return <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-4 flex items-start border border-purple-100 shadow-sm">
      <Sparkles size={20} className="text-pink-500 mr-3 mt-0.5 flex-shrink-0" />
      <p className="text-gray-700 text-sm font-medium">{getMessage()}</p>
    </div>;
}