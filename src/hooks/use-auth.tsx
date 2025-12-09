'use client';
import { useState, useContext, createContext, type ReactNode, useEffect, useCallback } from 'react';
import { useAdminData } from '@/contexts/admin-data-context';
import type { User } from '@/lib/types';
import { useRouter } from 'next/navigation';

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (email: string) => boolean;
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

        // Fallback to admin user on first load if no user is set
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
  const [userId, setUserId] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  
  useEffect(() => {
    // Initialize userId only once on the client
    setUserId(getInitialUserId());
  }, []);

  useEffect(() => {
    if (isInitialized) {
        if (userId) {
            const currentUser = users.find(u => u.id === userId) || null;
            setUser(currentUser);
            if (!currentUser) {
              // If the logged-in user was deleted, log them out.
              logout();
            }
        } else {
            setUser(null);
        }
        setLoading(false);
    }
  }, [userId, users, isInitialized]);


  const login = useCallback((email: string): boolean => {
    const userToLogin = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (userToLogin) {
      setUserId(userToLogin.id);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('userId', JSON.stringify(userToLogin.id));
      }
      return true;
    }
    return false;
  }, [users]);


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
    setUser(null); // Clear user state immediately
    router.push('/login');
  };

  const value = {
    user,
    loading,
    login,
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
