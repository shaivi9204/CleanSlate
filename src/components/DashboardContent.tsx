import React, { useState } from 'react';
import { ProgressTracker } from './ProgressTracker';
import { ConsumptionForm } from './ConsumptionForm';
import { TrendGraph } from './TrendGraph';
import { MotivationalMessage } from './MotivationalMessage';
import { NicotineProgressBar } from './NicotineProgressBar';
import { SmokingHistory } from './SmokingHistory';
import { cigaretteBrands } from '../data/cigaretteBrands';
export interface ConsumptionEntry {
  id: string;
  brand: string;
  quantity: number;
  nicotineContent: number;
  timestamp: Date;
}
export function DashboardContent() {
  const [consumptionData, setConsumptionData] = useState([5, 4, 6, 3, 2, 1, 3]);
  const [todayConsumption, setTodayConsumption] = useState(0);
  const [todayNicotine, setTodayNicotine] = useState(0);
  const [historyEntries, setHistoryEntries] = useState<ConsumptionEntry[]>([{
    id: '1',
    brand: 'Marlboro Light',
    quantity: 2,
    nicotineContent: 0.8,
    timestamp: new Date(Date.now() - 3600000)
  }, {
    id: '2',
    brand: 'Camel Blue',
    quantity: 1,
    nicotineContent: 0.7,
    timestamp: new Date(Date.now() - 7200000)
  }]);
  const handleConsumptionSubmit = (brand: string, quantity: number) => {
    const brandInfo = cigaretteBrands.find(b => b.name === brand);
    if (!brandInfo) return;
    const nicotineAmount = brandInfo.nicotineContent * quantity;
    setTodayConsumption(prev => prev + quantity);
    setTodayNicotine(prev => prev + nicotineAmount);
    const newEntry: ConsumptionEntry = {
      id: Date.now().toString(),
      brand,
      quantity,
      nicotineContent: brandInfo.nicotineContent,
      timestamp: new Date()
    };
    setHistoryEntries(prev => [newEntry, ...prev]);
    const newData = [...consumptionData];
    newData.push(todayConsumption + quantity);
    newData.shift();
    setConsumptionData(newData);
  };
  const handleDeleteEntry = (id: string) => {
    const entryToDelete = historyEntries.find(entry => entry.id === id);
    if (entryToDelete) {
      setTodayConsumption(prev => prev - entryToDelete.quantity);
      setTodayNicotine(prev => prev - entryToDelete.quantity * entryToDelete.nicotineContent);
      setHistoryEntries(prev => prev.filter(entry => entry.id !== id));
    }
  };
  const calculateProgress = () => {
    const startValue = consumptionData[0] || 1;
    const currentValue = consumptionData[consumptionData.length - 1];
    const reduction = Math.max(0, (startValue - currentValue) / startValue);
    return Math.round(reduction * 100);
  };
  return <div className="space-y-6">
      <h2 className="text-2xl font-medium text-gray-700">Your Progress</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-3xl shadow-lg p-6 border border-purple-100">
            <h3 className="text-lg font-medium text-gray-600 mb-4">
              Weekly Trend
            </h3>
            <TrendGraph data={consumptionData} />
          </div>
        </div>
        <div>
          <div className="bg-white rounded-3xl shadow-lg p-6 border border-pink-100">
            <h3 className="text-lg font-medium text-gray-600 mb-4">
              Your Progress
            </h3>
            <ProgressTracker progress={calculateProgress()} />
            <NicotineProgressBar nicotineAmount={todayNicotine} />
            <MotivationalMessage progress={calculateProgress()} />
          </div>
        </div>
      </div>
      <div className="bg-white rounded-3xl shadow-lg p-6 border border-sky-100">
        <h3 className="text-lg font-medium text-gray-600 mb-4">
          Log Today's Consumption
        </h3>
        <ConsumptionForm onSubmit={handleConsumptionSubmit} />
      </div>
      <div className="bg-white rounded-3xl shadow-lg p-6 border border-purple-100">
        <h3 className="text-lg font-medium text-gray-600 mb-4">
          Smoking History
        </h3>
        <SmokingHistory entries={historyEntries} onDelete={handleDeleteEntry} />
      </div>
    </div>;
}