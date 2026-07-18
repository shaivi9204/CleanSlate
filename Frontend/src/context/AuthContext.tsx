import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { authAPI } from '../services/api';

// Define types
interface User {
  id: number;
  username: string;
  email: string;
  avg_cigarettes_per_day?: number;
  cigarette_cost?: number;
  created_at?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (userData: any) => Promise<void>;
  logout: () => void;
  error: string | null;
}

// Create the context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Create the provider component
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Check if user is already authenticated on mount
  useEffect(() => {
    console.log('AuthContext initialized');
    const checkAuthStatus = async () => {
      const token = localStorage.getItem('token');
      console.log('Found token:', token ? 'Yes' : 'No');
      if (token) {
        try {
          const userData = await authAPI.getCurrentUser();
          console.log('User data fetched:', userData);
          setUser(userData);
        } catch (err) {
          // If token is invalid, clear it
          localStorage.removeItem('token');
          console.error('Authentication error:', err);
        }
      }
      setIsLoading(false);
    };

    checkAuthStatus();
  }, []);

  // Login function
  const login = async (username: string, password: string) => {
    setIsLoading(true);
    setError(null);
    try {
      await authAPI.login(username, password);
      const userData = await authAPI.getCurrentUser();
      setUser(userData);
    } catch (err) {
      setError(typeof err === 'string' ? err : 'Login failed');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Register function
  const register = async (userData: any) => {
    setIsLoading(true);
    setError(null);
    try {
      await authAPI.register(userData);
      await login(userData.username, userData.password);
    } catch (err) {
      setError(typeof err === 'string' ? err : 'Registration failed');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Logout function
  const logout = () => {
    authAPI.logout();
    setUser(null);
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
    error
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to use the auth context
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
} 