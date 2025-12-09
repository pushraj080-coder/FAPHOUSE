'use client';
import { mockPaymentRequests, mockUsers, getMockCards } from '@/lib/data';
import type { PaymentRequest, User, Card } from '@/lib/types';
import { createContext, useContext, useState, type ReactNode, useEffect, useCallback } from 'react';

export type AdminDataContextType = {
  users: User[];
  requests: PaymentRequest[];
  cards: Card[];
  updateUser: (user: Partial<User> & { id: string }) => void;
  deleteUser: (userId: string) => void;
  updateRequest: (request: PaymentRequest) => void;
  approveRequest: (requestId: string) => void;
  addCard: (card: Omit<Card, 'id'>) => void;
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
    console.warn(`Error writing ${key} to localStorage. Data will be temporary.`, error);
  }
}

export function AdminDataProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>([]);
  const [requests, setRequests] = useState<PaymentRequest[]>([]);
  const [cards, setCards] = useState<Card[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // Initialize state from localStorage on the client only
    const storedUsers = getFromLocalStorage('users', mockUsers);
    const storedRequests = getFromLocalStorage('paymentRequests', mockPaymentRequests);
    const storedCards = getFromLocalStorage('cards', getMockCards());

    setUsers(storedUsers);
    setRequests(storedRequests);
    setCards(storedCards.length > 0 ? storedCards : getMockCards());
    setIsInitialized(true);

    // Only set initial data in local storage, to prevent quota errors with large images
    if (!window.localStorage.getItem('users')) {
      setInLocalStorage('users', mockUsers);
    }
    if (!window.localStorage.getItem('paymentRequests')) {
      setInLocalStorage('paymentRequests', mockPaymentRequests);
    }
    if (!window.localStorage.getItem('cards')) {
      setInLocalStorage('cards', getMockCards());
    }

  }, []);

  const updateUser = useCallback((updatedUserData: Partial<User> & { id: string }) => {
    setUsers((prevUsers) => 
      prevUsers.map((u) => (u.id === updatedUserData.id ? { ...u, ...updatedUserData } : u))
    );
  }, []);

  const deleteUser = useCallback((userId: string) => {
    setUsers((prevUsers) => prevUsers.filter((u) => u.id !== userId));
  }, []);

  const updateRequest = useCallback((updatedRequest: PaymentRequest) => {
    setRequests((prevRequests) =>
      prevRequests.map((r) => (r.id === updatedRequest.id ? updatedRequest : r))
    );
  }, []);
  
  const approveRequest = useCallback((requestId: string) => {
    setRequests((prevRequests) => {
      const request = prevRequests.find(r => r.id === requestId);
      if (!request || request.status !== 'pending') return prevRequests;
      
      setUsers(prevUsers => prevUsers.map(user => {
        if (user.id === request.user.id) {
          return { ...user, balance: user.balance + request.amount };
        }
        return user;
      }));
      
      return prevRequests.map(r => 
        r.id === requestId ? { ...r, status: 'approved' } : r
      );
    });
  }, []);

  const addCard = useCallback((newCardData: Omit<Card, 'id'>) => {
    const newCard: Card = {
      ...newCardData,
      id: `card-${Date.now()}` // Simple unique ID generation
    };
    setCards(prevCards => [newCard, ...prevCards]);
  }, []);

  const updateCard = useCallback((updatedCard: Card) => {
    setCards((prevCards) => prevCards.map((c) => (c.id === updatedCard.id ? updatedCard : c)));
  }, []);

  const value = { users, requests, cards, updateUser, deleteUser, updateRequest, approveRequest, addCard, updateCard };

  return (
    <AdminDataContext.Provider value={value}>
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
