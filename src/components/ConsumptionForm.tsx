import React, { useState } from 'react';
import { PlusIcon, MinusIcon, CheckIcon, CigaretteIcon } from 'lucide-react';
import { cigaretteBrands } from '../data/cigaretteBrands';
interface ConsumptionFormProps {
  onSubmit: (brand: string, amount: number) => void;
}
export function ConsumptionForm({
  onSubmit
}: ConsumptionFormProps) {
  const [brand, setBrand] = useState(cigaretteBrands[0].name);
  const [quantity, setQuantity] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const handleIncrement = () => {
    setQuantity(prev => prev + 1);
  };
  const handleDecrement = () => {
    setQuantity(prev => Math.max(1, prev - 1));
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(brand, quantity);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setQuantity(1);
    }, 2000);
  };
  const selectedBrand = cigaretteBrands.find(b => b.name === brand);
  const nicotineAmount = selectedBrand ? (selectedBrand.nicotineContent * quantity).toFixed(1) : '0.0';
  return <form onSubmit={handleSubmit} className="max-w-md">
      <div className="flex flex-col space-y-4">
        <div>
          <label htmlFor="brand" className="block text-gray-500 mb-2 font-medium">
            Select brand
          </label>
          <div className="relative">
            <select id="brand" value={brand} onChange={e => setBrand(e.target.value)} className="w-full p-3 bg-sky-50 border border-sky-100 rounded-xl text-gray-600 appearance-none focus:outline-none focus:ring-2 focus:ring-sky-200 transition-all">
              {cigaretteBrands.map(brand => <option key={brand.name} value={brand.name}>
                  {brand.name} ({brand.nicotineContent} mg)
                </option>)}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
              <CigaretteIcon size={18} className="text-gray-400" />
            </div>
          </div>
        </div>
        <div>
          <label htmlFor="quantity" className="block text-gray-500 mb-2 font-medium">
            Quantity
          </label>
          <div className="flex items-center">
            <button type="button" onClick={handleDecrement} className="w-12 h-12 rounded-xl bg-pink-50 border border-pink-100 flex items-center justify-center hover:bg-pink-100 transition-colors">
              <MinusIcon size={18} className="text-pink-600" />
            </button>
            <div className="mx-4 w-16 text-center">
              <input type="number" id="quantity" value={quantity} onChange={e => setQuantity(parseInt(e.target.value) || 1)} min="1" className="w-16 h-12 text-center border border-gray-200 rounded-xl text-gray-700" />
            </div>
            <button type="button" onClick={handleIncrement} className="w-12 h-12 rounded-xl bg-pink-50 border border-pink-100 flex items-center justify-center hover:bg-pink-100 transition-colors">
              <PlusIcon size={18} className="text-pink-600" />
            </button>
            <div className="ml-4 px-4 py-2 bg-gray-50 rounded-xl border border-gray-100">
              <span className="text-sm text-gray-500">
                Total:{' '}
                <span className="font-medium text-gray-700">
                  {nicotineAmount} mg
                </span>
              </span>
            </div>
          </div>
        </div>
        <button type="submit" className={`px-6 py-3 rounded-xl font-medium transition-all transform ${submitted ? 'bg-purple-500 text-white' : 'bg-gradient-to-r from-purple-400 to-pink-400 text-white hover:shadow-md hover:-translate-y-0.5'}`} disabled={submitted}>
          {submitted ? <span className="flex items-center justify-center">
              <CheckIcon size={18} className="mr-1" /> Logged Successfully
            </span> : 'Log Consumption'}
        </button>
      </div>
    </form>;
}