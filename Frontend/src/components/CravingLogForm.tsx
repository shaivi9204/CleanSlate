import React, { useState } from 'react';

interface CravingLogFormProps {
  onSubmit: (intensity: number, trigger: string, resisted: boolean, notes?: string) => void;
}

export function CravingLogForm({ onSubmit }: CravingLogFormProps) {
  const [intensity, setIntensity] = useState(5);
  const [trigger, setTrigger] = useState('');
  const [resisted, setResisted] = useState(true);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  
  const commonTriggers = ['Stress', 'After meal', 'Social situation', 'Boredom', 'Morning routine', 'With alcohol', 'Other'];
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(intensity, trigger, resisted, notes);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIntensity(5);
      setTrigger('');
      setNotes('');
    }, 2000);
  };
  
  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg shadow-sm mt-4">
      <h3 className="text-lg font-medium mb-3">Log a Craving</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Intensity (1-10)</label>
          <input
            type="range"
            min="1"
            max="10"
            value={intensity}
            onChange={(e) => setIntensity(parseInt(e.target.value))}
            className="w-full"
          />
          <div className="text-center text-sm">{intensity}/10</div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Trigger</label>
          <select
            value={trigger}
            onChange={(e) => setTrigger(e.target.value)}
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-sky-500 focus:ring-sky-500"
          >
            <option value="" disabled>Select a trigger</option>
            {commonTriggers.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="mb-3">
        <label className="block text-sm font-medium text-gray-700 mb-1">Did you resist?</label>
        <div className="flex gap-4">
          <label className="inline-flex items-center">
            <input
              type="radio"
              checked={resisted}
              onChange={() => setResisted(true)}
              className="text-sky-600"
            />
            <span className="ml-2">Yes</span>
          </label>
          <label className="inline-flex items-center">
            <input
              type="radio"
              checked={!resisted}
              onChange={() => setResisted(false)}
              className="text-red-600"
            />
            <span className="ml-2">No</span>
          </label>
        </div>
      </div>
      
      <div className="mb-3">
        <label className="block text-sm font-medium text-gray-700 mb-1">Notes (optional)</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full rounded-md border-gray-300 shadow-sm focus:border-sky-500 focus:ring-sky-500"
          rows={2}
        ></textarea>
      </div>
      
      <button
        type="submit"
        className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-md"
      >
        {submitted ? 'Logged!' : 'Log Craving'}
      </button>
    </form>
  );
}
