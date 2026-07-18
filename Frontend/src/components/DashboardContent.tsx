import React, { useEffect, useState } from 'react';
import { TrendGraph } from './TrendGraph';
import { SmokingHistory } from './SmokingHistory';
import { ProgressTracker } from './ProgressTracker';
import { MotivationalMessage } from './MotivationalMessage';
import { ConsumptionForm } from './ConsumptionForm';
import { CravingLogForm } from './CravingLogForm';
import { DashboardQuickNav } from './DashboardQuickNav';
import { trackingAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { mockLogs, mockStats, mockProgress } from '../services/mockData';
import { cigaretteBrands } from '../data/cigaretteBrands';

// Use mock data in development mode if desired
const USE_MOCK_DATA = true; // Set to true to use mock data instead of API calls

// Define types for tracking data
interface LogEntry {
  id: number;
  user_id: string;
  timestamp: string;
  craving_intensity: number;
  trigger: string;
  resisted: boolean;
  notes: string | null;
}

interface ProgressData {
  id: number;
  user_id: string;
  date: string;
  cigarettes_avoided: number;
  money_saved: number;
  current_streak: number;
  longest_streak: number;
}

interface StatsData {
  total_cravings: number;
  resisted: number;
  success_rate: number;
  avg_intensity: number;
  top_triggers: Array<[string, number]>;
  progress: ProgressData | null;
}

export interface ConsumptionEntry {
  id: string;
  brand: string;
  quantity: number;
  nicotineContent: number;
  timestamp: Date;
  notes?: string;
}

export function DashboardContent() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [logs, setLogs] = useState([]);
  const [stats, setStats] = useState(null);
  const [progress, setProgress] = useState(null);
  const [consumptionEntries, setConsumptionEntries] = useState([]);

  // Handle consumption form submission
  const handleConsumptionSubmit = (brand: string, amount: number) => {
    const selectedBrand = cigaretteBrands.find(b => b.name === brand);
    if (!selectedBrand) return;

    const newEntry: ConsumptionEntry = {
      id: Date.now().toString(),
      brand,
      quantity: amount,
      nicotineContent: selectedBrand.nicotineContent * amount,
      timestamp: new Date()
    };

    setConsumptionEntries(prev => [...prev, newEntry]);

    // Connect to backend API
    try {
      trackingAPI.logCraving({
        user_id: '1', // This would come from authenticated user
        craving_intensity: Math.floor(Math.random() * 6) + 5, // Mock intensity between 5-10
        trigger: 'Regular consumption',
        resisted: false,
        notes: `Consumed ${amount} ${brand} cigarettes`
      });
    } catch (err) {
      console.error('Failed to log consumption:', err);
    }
  };

  // Handle craving form submission
  const handleCravingSubmit = (intensity: number, trigger: string, resisted: boolean, notes?: string) => {
    try {
      trackingAPI.logCraving({
        user_id: '1', // This would come from authenticated user
        craving_intensity: intensity,
        trigger: trigger,
        resisted: resisted,
        notes: notes || null
      });
    } catch (err) {
      console.error('Failed to log craving:', err);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        // Use mock data or fetch from API
        if (USE_MOCK_DATA || !isAuthenticated) {
          // Short delay to simulate API call
          await new Promise(resolve => setTimeout(resolve, 500));
          setLogs(mockLogs);
          setStats(mockStats);
          setProgress(mockProgress);
        } else {
          // Fetch all data in parallel
          const [logsData, statsData, progressData] = await Promise.all([
            trackingAPI.getLogs(30),
            trackingAPI.getStats(30),
            trackingAPI.getProgress()
          ]);

          setLogs(logsData);
          setStats(statsData);
          setProgress(progressData);
        }
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError('Failed to load dashboard data. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [isAuthenticated]);

  // Calculate progress percentage (0-100)
  const progressPercentage = progress?.current_streak
    ? Math.min(100, (progress.current_streak / 30) * 100)
    : 0;

  // Show loading while fetching data
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-800 rounded-lg p-4 mb-4">
        <p>{error}</p>
        <button 
          className="mt-2 bg-red-100 hover:bg-red-200 text-red-800 font-semibold py-2 px-4 rounded"
          onClick={() => window.location.reload()}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <DashboardQuickNav />

      {/* Trend Graph Section */}
      <section id="progress" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">Your Progress Over Time</h2>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <TrendGraph data={consumptionEntries} />
        </div>
      </section>

      {/* Log Cigarette Consumption Form */}
      <section id="log-consumption" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">Log Cigarette Consumption</h2>
        <ConsumptionForm onSubmit={handleConsumptionSubmit} />
      </section>

      {/* Progress Stats */}
      <section id="stats" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">Your Current Progress</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-sky-600">
                {progress?.cigarettes_avoided || 0}
              </div>
              <div className="text-sm text-gray-500">Cigarettes Avoided</div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600">
                ₹{progress?.money_saved.toFixed(2) || '0.00'}
              </div>
              <div className="text-sm text-gray-500">Money Saved</div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <ProgressTracker
              currentStreak={progress?.current_streak || 0}
              longestStreak={progress?.longest_streak || 0}
            />
          </div>
        </div>
      </section>

      {/* Cigarette Consumption History */}
      <section id="history" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">Your Cigarette Consumption</h2>
        <SmokingHistory logs={consumptionEntries} />
      </section>

      {/* Add Craving Log Form */}
      <section id="cravings" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">Track Your Cravings</h2>
        <CravingLogForm onSubmit={handleCravingSubmit} />
      </section>

      {/* Motivational Message */}
      <section>
        <div className="bg-gradient-to-r from-sky-500 to-indigo-600 rounded-lg shadow-sm p-6 text-white">
          <MotivationalMessage 
            streak={progress?.current_streak || 0} 
            resisted={stats?.resisted || 0} 
          />
        </div>
      </section>
    </div>
  );
}
