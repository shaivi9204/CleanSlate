import React from 'react';
import { TrendingUpIcon, CalendarHeartIcon, SmileIcon, BrainCircuitIcon, HeartHandshakeIcon, ArrowRightIcon } from 'lucide-react';
interface LandingPageProps {
  setActiveTab: (tab: string) => void;
}
export function LandingPage({
  setActiveTab
}: LandingPageProps) {
  return <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="w-full py-4 px-6 flex justify-between items-center">
        <div className="flex items-center">
          <div className="h-10 w-10 rounded-full bg-gradient-to-r from-purple-400 via-sky-400 to-pink-400 flex items-center justify-center mr-3">
            <span className="text-white font-bold text-lg">CS</span>
          </div>
          <h1 className="text-2xl font-medium text-gray-800">Cleanslate</h1>
        </div>
        <div className="hidden md:flex items-center space-x-6">
          <button className="text-gray-600 hover:text-pink-500 font-medium">
            About
          </button>
          <button className="text-gray-600 hover:text-pink-500 font-medium">
            Features
          </button>
          <button className="text-gray-600 hover:text-pink-500 font-medium">
            Testimonials
          </button>
          <button onClick={() => setActiveTab('dashboard')} className="px-5 py-2 bg-gradient-to-r from-emerald-400 to-sky-400 text-white font-medium rounded-full hover:shadow-md transition-all">
            Sign In
          </button>
        </div>
        <button className="md:hidden text-gray-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </nav>
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-16 md:py-24">
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 leading-tight">
            Start Your Journey to a{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-sky-500">
              Nicotine-Free
            </span>{' '}
            Life
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Cleanslate helps you track, reduce, and eventually eliminate
            nicotine consumption with a supportive, judgment-free approach.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button onClick={() => setActiveTab('dashboard')} className="px-8 py-3 bg-gradient-to-r from-emerald-400 to-sky-400 text-white font-medium rounded-full hover:shadow-lg transition-all transform hover:-translate-y-1">
              Start Your Clean Journey
            </button>
            <button className="px-8 py-3 bg-white text-gray-700 font-medium rounded-full border border-gray-200 hover:border-sky-300 hover:shadow-md transition-all">
              Learn More
            </button>
          </div>
        </div>
        <div className="md:w-1/2 flex justify-center">
          <img src="https://images.unsplash.com/photo-1617791160505-6f00504e3519?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Person breathing fresh air" className="rounded-3xl shadow-lg w-full max-w-md" />
        </div>
      </section>
      {/* Features Section */}
      <section className="bg-white py-16 px-6 md:px-16 rounded-t-[3rem]">
        <h3 className="text-3xl font-bold text-center text-gray-800 mb-4">
          How Cleanslate Helps
        </h3>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Our gentle approach combines tracking, support, and personalized
          guidance to help you break free from nicotine.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100 shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
              <div size={24} className="text-purple-600" />
            </div>
            <h4 className="text-xl font-medium text-gray-800 mb-2">
              Habit Tracking
            </h4>
            <p className="text-gray-600">
              Monitor your daily consumption with detailed insights and
              visualize your progress over time.
            </p>
          </div>
          <div className="bg-sky-50 p-6 rounded-2xl border border-sky-100 shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center mb-4">
              <div size={24} className="text-sky-600" />
            </div>
            <h4 className="text-xl font-medium text-gray-800 mb-2">
              Supportive Chatbot
            </h4>
            <p className="text-gray-600">
              Get 24/7 emotional support and practical tips from our caring AI
              assistant whenever cravings hit.
            </p>
          </div>
          <div className="bg-pink-50 p-6 rounded-2xl border border-pink-100 shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mb-4">
              <TrendingUpIcon size={24} className="text-pink-600" />
            </div>
            <h4 className="text-xl font-medium text-gray-800 mb-2">
              Progress Insights
            </h4>
            <p className="text-gray-600">
              See how your efforts translate to health improvements and
              celebrate your milestones.
            </p>
          </div>
        </div>
      </section>
      {/* Benefits Section */}
      <section className="bg-white px-6 md:px-16 py-16">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            Benefits Along Your Journey
          </h3>
          <div className="space-y-6">
            <div className="flex items-start">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <CalendarHeartIcon size={20} className="text-purple-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800 mb-1">
                  Track at Your Own Pace
                </h4>
                <p className="text-gray-600">
                  No pressure, no judgment. Cleanslate adapts to your personal
                  quitting journey.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <SmileIcon size={20} className="text-sky-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800 mb-1">
                  Positive Reinforcement
                </h4>
                <p className="text-gray-600">
                  Celebrate every win with encouragement that keeps you
                  motivated.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <BrainCircuitIcon size={20} className="text-pink-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800 mb-1">
                  Understand Your Triggers
                </h4>
                <p className="text-gray-600">
                  Gain insights into what causes cravings and develop strategies
                  to overcome them.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                <HeartHandshakeIcon size={20} className="text-purple-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800 mb-1">
                  Community Support
                </h4>
                <p className="text-gray-600">
                  You're not alone. Connect with others on the same journey for
                  mutual encouragement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Call to Action */}
      <section className="bg-gradient-to-r from-emerald-50 via-sky-50 to-pink-50 px-6 md:px-16 py-16 text-center">
        <h3 className="text-3xl font-bold text-gray-800 mb-4">
          Ready to Begin Your Fresh Start?
        </h3>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Take the first step toward a healthier, nicotine-free life with
          Cleanslate by your side.
        </p>
        <button onClick={() => setActiveTab('dashboard')} className="px-8 py-3 bg-gradient-to-r from-emerald-400 to-sky-400 text-white font-medium rounded-full hover:shadow-lg transition-all transform hover:-translate-y-1 inline-flex items-center">
          Start Your Clean Journey
          <ArrowRightIcon size={18} className="ml-2" />
        </button>
      </section>
      {/* Footer */}
      <footer className="bg-white px-6 md:px-16 py-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-6 md:mb-0">
            <div className="h-8 w-8 rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-pink-400 flex items-center justify-center mr-2">
              <span className="text-white font-bold text-sm">CS</span>
            </div>
            <span className="text-gray-700 font-medium">Cleanslate</span>
          </div>
          <div className="flex space-x-6 mb-6 md:mb-0">
            <a href="#" className="text-gray-500 hover:text-emerald-500">
              About
            </a>
            <a href="#" className="text-gray-500 hover:text-emerald-500">
              Privacy
            </a>
            <a href="#" className="text-gray-500 hover:text-emerald-500">
              Terms
            </a>
            <a href="#" className="text-gray-500 hover:text-emerald-500">
              Contact
            </a>
          </div>
          <div className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Cleanslate. All rights reserved.
          </div>
        </div>
      </footer>
    </div>;
}