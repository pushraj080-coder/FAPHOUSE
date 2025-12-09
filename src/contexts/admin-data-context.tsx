'use client';
import { mockPaymentRequests, mockUsers, getMockCards } from '@/lib/data';
import type { PaymentRequest, User, Card } from '@/lib/types';
import { createContext, useContext, useState, type ReactNode, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';

export type AdminDataContextType = {
  users: User[];
  requests: PaymentRequest[];
  cards: Card[];
  updateUser: (user: User) => void;
  deleteUser: (userId: string) => void;
  updateRequest: (request: PaymentRequest) => void;
  approveRequest: (requestId: string) => void;
  updateCard: (card: Card) => void;
};

const AdminDataContext = createContext<AdminDataContextType | undefined>(undefined);

const getFromLocalStorage = <T,>(key: string, fallback: T): T => {
  if (typeof window === 'undefined') {
    return fallback;
  }
  try {
    const item = window.localStorage.getItem(key);
    if (item === null) return fallback;
    return JSON.parse(item, (k, v) => {
      // A simple reviver to convert date strings back to Date objects
      if (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}.\d{3}Z$/.test(v)) {
        return new Date(v);
      }
      return v;
    });
  } catch (error) {
    console.error(`Error reading ${key} from localStorage`, error);
    return fallback;
  }
};

const setInLocalStorage = <T,>(key: string, value: T) => {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing ${key} to localStorage`, error);
  }
}

export function AdminDataProvider({ children }: { children: ReactNode }) {
  const { user: authUser, updateUser: updateAuthUser } = useAuth();

  const [users, setUsers] = useState<User[]>([]);
  const [requests, setRequests] = useState<PaymentRequest[]>([]);
  const [cards, setCards] = useState<Card[]>([]);

  useEffect(() => {
    // Initialize state from localStorage on the client only
    setUsers(getFromLocalStorage('users', mockUsers));
    setRequests(getFromLocalStorage('paymentRequests', mockPaymentRequests));
    setCards(getFromLocalStorage('cards', getMockCards()));
  }, []);


  useEffect(() => {
    setInLocalStorage('users', users);
  }, [users]);
  
  useEffect(() => {
     if (authUser) {
      const latestAuthUserData = users.find(u => u.id === authUser.id);
      if (latestAuthUserData && JSON.stringify(latestAuthUserData) !== JSON.stringify(authUser)) {
          updateAuthUser(latestAuthUserData, false);
      }
    }
  }, [users, authUser, updateAuthUser]);

  useEffect(() => {
    setInLocalStorage('paymentRequests', requests)
  }, [requests]);
  
  useEffect(() => {
    if (cards.length > 0) {
      setInLocalStorage('cards', cards);
    }
  }, [cards]);


  const updateUser = (updatedUser: User) => {
    setUsers((prevUsers) => prevUsers.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
  };

  const deleteUser = (userId: string) => {
    setUsers((prevUsers) => prevUsers.filter((u) => u.id !== userId));
  };

  const updateRequest = (updatedRequest: PaymentRequest) => {
    setRequests((prevRequests) =>
      prevRequests.map((r) => (r.id === updatedRequest.id ? updatedRequest : r))
    );
  };
  
  const approveRequest = (requestId: string) => {
    const request = requests.find(r => r.id === requestId);
    if (!request || request.status !== 'pending') return;

    setUsers(prevUsers => prevUsers.map(user => {
      if (user.id === request.user.id) {
        return { ...user, balance: user.balance + request.amount };
      }
      return user;
    }));

    setRequests(prevRequests => prevRequests.map(r => 
      r.id === requestId ? { ...r, status: 'approved' } : r
    ));
  };

  const updateCard = (updatedCard: Card) => {
    setCards((prevCards) => prevCards.map((c) => (c.id === updatedCard.id ? updatedCard : c)));
  };


  return (
    <AdminDataContext.Provider value={{ users, requests, cards, updateUser, deleteUser, updateRequest, approveRequest, updateCard }}>
      {children}
    </AdminDataContext.Provider>
  );
}

export const useAdminData = () => {
  const context = useContext(AdminDataContext);
  if (!context) {
    throw new Error('useAdminData must be used within an AdminDataProvider');
  }
  return context;
};
