'use client';
import { useState, useContext, createContext, type ReactNode, useEffect, useCallback, useMemo } from 'react';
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

        const usersRaw = window.localStorage.getItem('users');
        const users = usersRaw ? JSON.parse(usersRaw) : [];
        const adminUser = users?.find((u: User) => u.isAdmin);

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

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const { users, updateUser: updateAdminUser } = useAdminData();
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    setUserId(getInitialUserId());
  }, []);

  const user = useMemo(() => {
    if (userId) {
        const currentUser = users.find(u => u.id === userId) || null;
        return currentUser;
    }
    return null;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, users]);

  useEffect(() => {
    if(!loading && !user && !window.location.pathname.includes('/login')){
        // optional: redirect if user is logged out due to data changes, but might be jarring.
        // For now, we will just clear the state.
    }
    if(!loading && user === null) {
      // User might have been deleted.
    }
    setLoading(false);
  }, [user, loading, router]);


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


  const updateUser = useCallback((newUserData: Partial<User>) => {
    if (user) {
      updateAdminUser({ ...newUserData, id: user.id });
    }
  }, [user, updateAdminUser]);

  const logout = useCallback(() => {
    if (typeof window !== 'undefined') {
        window.localStorage.removeItem('userId');
    }
    setUserId(null);
    router.push('/login');
  }, [router]);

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
