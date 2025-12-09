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
  deleteCard: (cardId: string) => void;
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
    // Catch quota exceeded errors, which can happen with large image data URIs
    if (error instanceof DOMException && (error.name === 'QuotaExceededError')) {
      console.warn(`Warning: Could not save '${key}' to localStorage because it would exceed the storage quota. Data will be temporary for this session.`);
    } else {
      console.warn(`Error writing ${key} to localStorage.`, error);
    }
  }
}

// Function to strip image data before saving to localStorage
const getCardsForStorage = (cards: Card[]) => {
  return cards.map(card => {
    // If image is a large data URI, don't save it.
    if (card.imageUrl.startsWith('data:image')) {
      const { imageUrl, ...rest } = card;
      return {...rest, imageUrl: ''}; // Store with an empty image URL
    }
    return card;
  });
};


export function AdminDataProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>([]);
  const [requests, setRequests] = useState<PaymentRequest[]>([]);
  const [cards, setCards] = useState<Card[]>([]);

  useEffect(() => {
    const initialUsers = getFromLocalStorage('users', mockUsers);
    const initialRequests = getFromLocalStorage('paymentRequests', mockPaymentRequests);
    const initialCards = getFromLocalStorage('cards', getMockCards());
    
    setUsers(initialUsers);
    setRequests(initialRequests);
    setCards(initialCards);

    // Only set initial mock data if it doesn't exist to avoid overwriting.
    if (!window.localStorage.getItem('users')) {
      setInLocalStorage('users', mockUsers);
    }
    if (!window.localStorage.getItem('paymentRequests')) {
      setInLocalStorage('paymentRequests', mockPaymentRequests);
    }
    if (!window.localStorage.getItem('cards')) {
      setInLocalStorage('cards', getCardsForStorage(getMockCards()));
    }
  }, []);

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
      setInLocalStorage('cards', getCardsForStorage(newCards));
      return newCards;
    });
  }, []);

  const updateCard = useCallback((updatedCard: Card) => {
    setCards((prevCards) => {
      const newCards = prevCards.map((c) => (c.id === updatedCard.id ? updatedCard : c));
      setInLocalStorage('cards', getCardsForStorage(newCards));
      return newCards;
    });
  }, []);

  const deleteCard = useCallback((cardId: string) => {
    setCards((prevCards) => {
      const newCards = prevCards.filter((c) => c.id !== cardId);
      setInLocalStorage('cards', getCardsForStorage(newCards));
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
    updateCard,
    deleteCard,
  }), [users, requests, cards, updateUser, deleteUser, updateRequest, approveRequest, addCard, updateCard, deleteCard]);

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
