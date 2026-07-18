import React from 'react';
// @ts-ignore
import { TrendingUpIcon, CalendarIcon, ClockIcon, BrainIcon, HeartIcon, ThumbsUpIcon } from 'lucide-react';
// @ts-ignore
import { ThermometerIcon, ActivityIcon } from 'lucide-react';

interface Stats {
  daysTracking: number;
  cigarettesAvoided: number;
  moneySaved: number;
  timeReclaimed: number;
  streakDays: number;
  nicotineReduction: number;
}

interface HealthBenefit {
  time: string;
  benefit: string;
  icon: JSX.Element;
}

export function StatisticsPage() {
  // Mock data for statistics
  const stats = {
    daysTracking: 32,
    cigarettesAvoided: 215,
    moneySaved: 107.5,
    timeReclaimed: 43,
    streakDays: 7,
    nicotineReduction: 68 // percentage
  };
  const healthBenefits = [{
    time: '20 minutes',
    benefit: 'Your heart rate and blood pressure drop',
    icon: <HeartIcon size={20} className="text-purple-500" />
  }, {
    time: '12 hours',
    benefit: 'Carbon monoxide in your blood drops to normal',
    icon: <ThermometerIcon size={20} className="text-purple-500" />
  }, {
    time: '2-3 weeks',
    benefit: 'Your circulation and lung function improve',
    icon: <ActivityIcon size={20} className="text-purple-500" />
  }, {
    time: '1-9 months',
    benefit: 'Coughing and shortness of breath decrease',
    icon: <BrainIcon size={20} className="text-purple-500" />
  }, {
    time: '1 year',
    benefit: 'Your risk of coronary heart disease is half that of a smoker',
    icon: <HeartIcon size={20} className="text-purple-500" />
  }];
  const quotes = ["Every time you resist a craving, you're getting stronger.", 'Progress is progress, no matter how small.', "The struggle you're in today is developing the strength you need tomorrow.", "Your body thanks you for every cigarette you don't smoke.", 'Small steps lead to big changes.', "You're not giving up smoking, you're gaining freedom.", 'Each day without nicotine is a victory worth celebrating.', "Believe you can, and you're halfway there."];
  // Randomly select a quote
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  return <div className="space-y-6">
      <h2 className="text-2xl font-medium text-gray-700">Your Statistics</h2>
      {/* Quote Card */}
      <div className="bg-white rounded-3xl shadow-lg p-6 border border-purple-100 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="flex items-start">
          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center mr-4 flex-shrink-0">
            <ThumbsUpIcon size={20} className="text-purple-600" />
          </div>
          <div>
            <p className="text-lg font-medium text-gray-700 italic">
              "{randomQuote}"
            </p>
          </div>
        </div>
      </div>
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl shadow-lg p-6 border border-purple-100">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center mr-3">
              <CalendarIcon size={20} className="text-purple-600" />
            </div>
            <h3 className="text-lg font-medium text-gray-700">
              Tracking Progress
            </h3>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-500">Days Tracking</span>
                <span className="text-sm font-medium text-purple-600">
                  {stats.daysTracking} days
                </span>
              </div>
              <div className="h-2 w-full bg-purple-50 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full" style={{
                width: `${Math.min(100, stats.daysTracking)}%`
              }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-500">Current Streak</span>
                <span className="text-sm font-medium text-purple-600">
                  {stats.streakDays} days
                </span>
              </div>
              <div className="h-2 w-full bg-purple-50 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full" style={{
                width: `${Math.min(100, stats.streakDays * 10)}%`
              }}></div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-3xl shadow-lg p-6 border border-purple-100">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center mr-3">
              <TrendingUpIcon size={20} className="text-purple-600" />
            </div>
            <h3 className="text-lg font-medium text-gray-700">
              Nicotine Reduction
            </h3>
          </div>
          <div className="flex flex-col items-center">
            <div className="relative w-32 h-32">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="#F3E8FF" strokeWidth="10" />
                <circle cx="50" cy="50" r="45" fill="none" stroke="url(#gradient)" strokeWidth="10" strokeDasharray={`${stats.nicotineReduction * 2.83} 283`} strokeDashoffset="0" strokeLinecap="round" transform="rotate(-90 50 50)" />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#C084FC" />
                    <stop offset="100%" stopColor="#F472B6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-purple-600">
                  {stats.nicotineReduction}%
                </span>
              </div>
            </div>
            <p className="mt-3 text-sm text-gray-600">
              Nicotine intake reduced
            </p>
          </div>
        </div>
        <div className="bg-white rounded-3xl shadow-lg p-6 border border-purple-100">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center mr-3">
              <ClockIcon size={20} className="text-purple-600" />
            </div>
            <h3 className="text-lg font-medium text-gray-700">Benefits</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Cigarettes Avoided</span>
              <span className="font-medium text-purple-600">
                {stats.cigarettesAvoided}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Money Saved</span>
              <span className="font-medium text-purple-600">
                ${stats.moneySaved.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Time Reclaimed</span>
              <span className="font-medium text-purple-600">
                {stats.timeReclaimed} hours
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* Health Benefits Timeline */}
      <div className="bg-white rounded-3xl shadow-lg p-6 border border-purple-100">
        <h3 className="text-lg font-medium text-gray-700 mb-4">
          Health Benefits Timeline
        </h3>
        <div className="space-y-4">
          {healthBenefits.map((benefit, index) => <div key={index} className="flex items-start">
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mr-3 flex-shrink-0 mt-1">
                {benefit.icon}
              </div>
              <div>
                <h4 className="font-medium text-gray-700">{benefit.time}</h4>
                <p className="text-gray-600">{benefit.benefit}</p>
              </div>
            </div>)}
        </div>
      </div>
    </div>;
}