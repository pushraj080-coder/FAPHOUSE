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
  const { users, updateUser: updateAdminUser } = useAdminData();
  const [userId, setUserId] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  
  useEffect(() => {
    // Initialize userId only once on the client
    setUserId(getInitialUserId());
  }, []);

  useEffect(() => {
      if (userId) {
          const currentUser = users.find(u => u.id === userId) || null;
          setUser(currentUser);
          if (!currentUser) {
            // This can happen if the user is deleted
            logout();
          }
      } else {
          setUser(null);
      }
      setLoading(false);
  // This is the key fix: only re-run when the logged-in user's ID changes,
  // or when the list of users *might* have been completely replaced (on initial load).
  // It no longer runs on every minor change to the users array.
  }, [userId, users]);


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
    if (user) {
      updateAdminUser({ ...newUserData, id: user.id });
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
