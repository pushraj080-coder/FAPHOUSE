'use client';
import { useState, useContext, createContext, type ReactNode, useEffect } from 'react';
import { useAdminData } from '@/contexts/admin-data-context';
import type { User } from '@/lib/types';
import { useRouter } from 'next/navigation';

type AuthContextType = {
  user: User | null;
  loading: boolean;
  updateUser: (newUserData: Partial<User>) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const getInitialUserId = (): string | null => {
    if (typeof window === 'undefined') {
        return null;
    }
    try {
        const item = window.localStorage.getItem('userId');
        if (item) return JSON.parse(item);

        const adminUser = getFromLocalStorage('users', [])?.find(u => u.isAdmin);
        if (adminUser) {
            window.localStorage.setItem('userId', JSON.stringify(adminUser.id));
            return adminUser.id;
        }

        return null;

    } catch (error) {
        console.error('Error reading userId from localStorage', error);
        return null;
    }
}

const getFromLocalStorage = <T,>(key: string, fallback: T[]): T[] => {
  if (typeof window === 'undefined') return fallback;
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (error) {
    console.warn(`Error reading ${key} from localStorage`, error);
    return fallback;
  }
}


export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const { users, updateUser: updateAdminUser, isInitialized } = useAdminData();
  const [userId, setUserId] = useState<string | null>(getInitialUserId());
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const user = users.find(u => u.id === userId) || null;
  
  useEffect(() => {
    if (isInitialized) {
      setLoading(false);
    }
  }, [isInitialized]);


  const updateUser = (newUserData: Partial<User>) => {
    if (userId) {
      updateAdminUser({ ...newUserData, id: userId });
    }
  };

  const logout = () => {
    if (typeof window !== 'undefined') {
        window.localStorage.removeItem('userId');
    }
    setUserId(null);
    router.push('/login');
  };

  const value = {
    user,
    loading,
    updateUser,
    logout,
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
