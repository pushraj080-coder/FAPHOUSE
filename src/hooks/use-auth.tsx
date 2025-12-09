'use client';
import { useState, useContext, createContext, type ReactNode, useEffect } from 'react';
import { mockUsers } from '@/lib/data';
import type { User } from '@/lib/types';

type AuthContextType = {
  user: User | null;
  loading: boolean;
  updateUser: (newUserData: Partial<User>) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Function to get the initial user from localStorage or fallback to mock data
const getInitialUser = (): User | null => {
  if (typeof window === 'undefined') {
    return mockUsers[0] || null;
  }
  try {
    const item = window.localStorage.getItem('user');
    return item ? JSON.parse(item) : (mockUsers[0] || null);
  } catch (error) {
    console.error('Error reading user from localStorage', error);
    return mockUsers[0] || null;
  }
};


export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUser(getInitialUser());
    setLoading(false);
  }, []);


  const updateUser = (newUserData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...newUserData };
      setUser(updatedUser);
      try {
        window.localStorage.setItem('user', JSON.stringify(updatedUser));
      } catch (error) {
        console.error('Error saving user to localStorage', error);
      }
    }
  };

  useEffect(() => {
    if (user) {
        try {
            localStorage.setItem('user', JSON.stringify(user));
        } catch (error) {
            console.error('Error saving user to localStorage on change', error);
        }
    }
  }, [user]);

  // In a real application, this would interact with an auth provider.
  const value = {
    user,
    loading,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
