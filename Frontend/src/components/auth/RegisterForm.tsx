import React, { useState } from 'react';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface RegisterFormProps {
  onClose: () => void;
}

export function RegisterForm({
  onClose
}: RegisterFormProps) {
  const { register, error: authError } = useAuth();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [avgCigarettes, setAvgCigarettes] = useState<number | ''>('');
  const [cigaretteCost, setCigaretteCost] = useState<number | ''>('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      await register({
        username,
        email,
        password,
        avg_cigarettes_per_day: avgCigarettes !== '' ? Number(avgCigarettes) : undefined,
        cigarette_cost: cigaretteCost !== '' ? Number(cigaretteCost) : undefined
      });
      
      // Close the modal - login is handled in the register function
      onClose();
    } catch (err) {
      console.error('Registration error:', err);
      setError(typeof err === 'string' ? err : 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return <form onSubmit={handleSubmit} className="space-y-4">
      <div className="text-center mb-6">
        <h3 className="text-xl font-medium text-gray-800">
          Create Your Account
        </h3>
        <p className="text-gray-500 mt-1">
          Start your journey to a healthier life
        </p>
      </div>
      
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">
          {error}
        </div>
      )}
      
      <div>
        <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
          Username
        </label>
        <input 
          id="username" 
          type="text" 
          value={username} 
          onChange={e => setUsername(e.target.value)} 
          className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-300 transition-colors" 
          placeholder="your_username" 
          required 
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-300 transition-colors" placeholder="your@email.com" required />
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
          Password
        </label>
        <div className="relative">
          <input id="password" type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-300 transition-colors pr-10" placeholder="••••••••" required minLength={8} />
          <button type="button" className="absolute inset-y-0 right-0 pr-3 flex items-center" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <EyeOffIcon size={18} className="text-gray-400" /> : <EyeIcon size={18} className="text-gray-400" />}
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-1">
          Must be at least 8 characters
        </p>
      </div>
      
      <div>
        <label htmlFor="avgCigarettes" className="block text-sm font-medium text-gray-700 mb-1">
          Average Cigarettes Per Day
        </label>
        <input 
          id="avgCigarettes" 
          type="number" 
          min="0"
          value={avgCigarettes} 
          onChange={e => setAvgCigarettes(e.target.value ? parseInt(e.target.value) : '')} 
          className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-300 transition-colors" 
          placeholder="Optional" 
        />
      </div>
      
      <div>
        <label htmlFor="cigaretteCost" className="block text-sm font-medium text-gray-700 mb-1">
          Cost Per Cigarette ($)
        </label>
        <input 
          id="cigaretteCost" 
          type="number" 
          min="0"
          step="0.01"
          value={cigaretteCost} 
          onChange={e => setCigaretteCost(e.target.value ? parseFloat(e.target.value) : '')} 
          className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-300 transition-colors" 
          placeholder="Optional" 
        />
      </div>
      
      <div className="flex items-center">
        <input id="terms" type="checkbox" className="h-4 w-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500" required />
        <label htmlFor="terms" className="ml-2 block text-sm text-gray-600">
          I agree to the{' '}
          <a href="#" className="text-purple-600 hover:text-purple-700">
            Terms of Service
          </a>{' '}
          and{' '}
          <a href="#" className="text-purple-600 hover:text-purple-700">
            Privacy Policy
          </a>
        </label>
      </div>
      <button type="submit" disabled={isLoading} className={`w-full py-3 rounded-xl text-white font-medium transition-all ${isLoading ? 'bg-purple-400 cursor-not-allowed' : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:shadow-md transform hover:-translate-y-0.5'}`}>
        {isLoading ? 'Creating Account...' : 'Create Account'}
      </button>
      <div className="mt-4 text-center">
        <p className="text-sm text-gray-500">Or register with</p>
        <div className="flex justify-center space-x-3 mt-2">
          <button type="button" className="p-2 border border-gray-200 rounded-full hover:bg-gray-50 transition-colors">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
          </button>
          <button type="button" className="p-2 border border-gray-200 rounded-full hover:bg-gray-50 transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
            </svg>
          </button>
          <button type="button" className="p-2 border border-gray-200 rounded-full hover:bg-gray-50 transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.022A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.29 2.747-1.022 2.747-1.022.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.917.678 1.852 0 1.335-.012 2.415-.012 2.741 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z" />
            </svg>
          </button>
        </div>
      </div>
    </form>;
}