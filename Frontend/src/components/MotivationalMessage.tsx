import React from 'react';
import { Sparkles } from 'lucide-react';

interface MotivationalMessageProps {
  streak: number;
  resisted: number;
}

export function MotivationalMessage({
  streak,
  resisted
}: MotivationalMessageProps) {
  const getMessage = () => {
    if (streak > 14) {
      return "Amazing progress! You're well on your way to a healthier life!";
    } else if (streak > 7) {
      return "You've made it past the first week - one of the hardest parts. Keep going!";
    } else if (streak > 3) {
      return "The first few days are the toughest. You're doing great!";
    } else if (resisted > 5) {
      return `You've resisted ${resisted} cravings! Every time you say no, you're getting stronger.`;
    } else {
      return "Every craving you resist makes the next one easier. You've got this!";
    }
  };

  return (
    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-4 flex items-start border border-purple-100 shadow-sm">
      <Sparkles size={20} className="text-pink-500 mr-3 mt-0.5 flex-shrink-0" />
      <p className="text-gray-700 text-sm font-medium">{getMessage()}</p>
    </div>
  );
}