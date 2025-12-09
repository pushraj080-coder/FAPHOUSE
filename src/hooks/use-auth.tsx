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
        // Do not auto-logout here, as it might cause issues during admin edits
        // if (!currentUser) {
        //   logout();
        // }
    } else {
        setUser(null);
    }
    setLoading(false);
  // This is a key fix: We only want this effect to run when the `userId` changes,
  // or when the entire `users` array reference changes (which should be stable).
  // This prevents re-renders on every minor data edit.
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
    setUser(null); // Clear user state immediately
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
