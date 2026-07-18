import React, { useState } from 'react';
import { PlusIcon, MinusIcon, CigaretteIcon } from 'lucide-react';
import { cigaretteBrands } from '../data/cigaretteBrands';

interface ConsumptionFormProps {
  onSubmit: (brand: string, amount: number) => void;
}

export function ConsumptionForm({ onSubmit }: ConsumptionFormProps) {
  const [brand, setBrand] = useState(cigaretteBrands[0].name);
  const [quantity, setQuantity] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(brand, quantity);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setQuantity(1);
    }, 2000);
  };
  
  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg shadow-sm">
      <div className="flex flex-wrap gap-3 items-end">
        <div className="flex-1 min-w-[120px]">
          <label className="block text-sm font-medium text-gray-700 mb-1">Brand</label>
          <select
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-sky-500 focus:ring-sky-500"
          >
            {cigaretteBrands.map(b => (
              <option key={b.name} value={b.name}>{b.name}</option>
            ))}
          </select>
        </div>
        
        <div className="w-24">
          <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
              className="p-1 rounded-l-md bg-gray-100 border border-gray-300"
            >
              <MinusIcon size={16} />
            </button>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-10 text-center border-y border-gray-300 p-1"
            />
            <button
              type="button"
              onClick={() => setQuantity(prev => prev + 1)}
              className="p-1 rounded-r-md bg-gray-100 border border-gray-300"
            >
              <PlusIcon size={16} />
            </button>
          </div>
        </div>
        
        <button
          type="submit"
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md flex items-center gap-1"
        >
          <CigaretteIcon size={16} />
          {submitted ? 'Logged!' : 'Log Cigarette'}
        </button>
      </div>
    </form>
  );
}
