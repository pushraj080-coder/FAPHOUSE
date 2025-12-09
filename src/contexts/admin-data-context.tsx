'use client';
import { mockPaymentRequests, mockUsers, getMockCards } from '@/lib/data';
import type { PaymentRequest, User, Card } from '@/lib/types';
import { createContext, useContext, useState, type ReactNode, useEffect, useCallback, useMemo } from 'react';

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
    console.warn(`Error reading ${key} from localStorage`, error);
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
    console.warn(`Error writing ${key} to localStorage. Data may be temporary.`, error);
  }
}

export function AdminDataProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>([]);
  const [requests, setRequests] = useState<PaymentRequest[]>([]);
  const [cards, setCards] = useState<Card[]>([]);

  useEffect(() => {
    const storedUsers = getFromLocalStorage('users', mockUsers);
    const storedRequests = getFromLocalStorage('paymentRequests', mockPaymentRequests);
    const storedCards = getFromLocalStorage('cards', getMockCards());

    setUsers(storedUsers);
    setRequests(storedRequests);
    setCards(storedCards);
    
    // Only set initial mock data if it doesn't exist to avoid quota errors on large image uploads
    if (!window.localStorage.getItem('users')) {
      setInLocalStorage('users', mockUsers);
    }
    if (!window.localStorage.getItem('paymentRequests')) {
      setInLocalStorage('paymentRequests', mockPaymentRequests);
    }
    // We avoid storing cards by default now to prevent large image data from causing errors.
    // If cards are not in localStorage, we initialize them from mock data.
    if (!window.localStorage.getItem('cards')) {
      setInLocalStorage('cards', getMockCards());
    }
  }, []);

  // Update local storage whenever data changes
  useEffect(() => {
    setInLocalStorage('users', users);
  }, [users]);

  useEffect(() => {
    setInLocalStorage('paymentRequests', requests);
  }, [requests]);

  useEffect(() => {
    // Avoid saving large card image data to local storage on every change.
    // We only save it on initial load now.
    // setInLocalStorage('cards', cards);
  }, [cards]);


  const updateUser = useCallback((updatedUserData: Partial<User> & { id: string }) => {
    setUsers((prevUsers) => {
      const newUsers = prevUsers.map((u) => (u.id === updatedUserData.id ? { ...u, ...updatedUserData } : u));
      setInLocalStorage('users', newUsers);
      return newUsers;
    });
  }, []);

  const deleteUser = useCallback((userId: string) => {
    setUsers((prevUsers) => {
      const newUsers = prevUsers.filter((u) => u.id !== userId);
      setInLocalStorage('users', newUsers);
      return newUsers;
    });
  }, []);

  const updateRequest = useCallback((updatedRequest: PaymentRequest) => {
    setRequests((prevRequests) => {
      const newRequests = prevRequests.map((r) => (r.id === updatedRequest.id ? updatedRequest : r));
      setInLocalStorage('paymentRequests', newRequests);
      return newRequests;
    });
  }, []);
  
  const approveRequest = useCallback((requestId: string) => {
    let approvedAmount = 0;
    let targetUserId = '';

    setRequests((prevRequests) => {
      const request = prevRequests.find(r => r.id === requestId);
      if (!request || request.status !== 'pending') return prevRequests;
      
      approvedAmount = request.amount;
      targetUserId = request.user.id;

      const newRequests = prevRequests.map(r => r.id === requestId ? { ...r, status: 'approved' } : r);
      setInLocalStorage('paymentRequests', newRequests);
      return newRequests;
    });
    
    if(targetUserId && approvedAmount > 0) {
        setUsers(prevUsers => {
            const newUsers = prevUsers.map(user => {
                if (user.id === targetUserId) {
                    return { ...user, balance: user.balance + approvedAmount };
                }
                return user;
            });
            setInLocalStorage('users', newUsers);
            return newUsers;
        });
    }
  }, []);

  const addCard = useCallback((newCardData: Omit<Card, 'id'>) => {
    setCards(prevCards => {
       const newCard: Card = {
        ...newCardData,
        id: `card-${Date.now()}-${Math.random()}`
      };
      const newCards = [newCard, ...prevCards];
      // Do not write to local storage here to avoid quota errors
      return newCards;
    });
  }, []);

  const updateCard = useCallback((updatedCard: Card) => {
    setCards((prevCards) => {
      const newCards = prevCards.map((c) => (c.id === updatedCard.id ? updatedCard : c));
      // Do not write to local storage here to avoid quota errors
      return newCards;
    });
  }, []);

  const value = useMemo(() => ({ 
    users, 
    requests, 
    cards, 
    updateUser, 
    deleteUser, 
    updateRequest, 
    approveRequest, 
    addCard, 
    updateCard 
  }), [users, requests, cards, updateUser, deleteUser, updateRequest, approveRequest, addCard, updateCard]);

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
