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
  addRequest: (requestData: Omit<PaymentRequest, 'id' | 'date' | 'status'>) => void;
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
    if (error instanceof DOMException && (error.name === 'QuotaExceededError')) {
      console.warn(`Warning: Could not save '${key}' to localStorage because it would exceed the storage quota. Data will be temporary for this session.`);
    } else {
      console.warn(`Error writing ${key} to localStorage.`, error);
    }
  }
}

const getCardsForStorage = (cards: Card[]) => {
  return cards.map(card => {
    // Only strip large image data URIs, not regular URLs
    if (card.imageUrl.startsWith('data:image') && card.imageUrl.length > 50000) {
      const { imageUrl, ...rest } = card;
      // Return an empty string for imageUrl to be handled by the UI
      return {...rest, imageUrl: ''}; 
    }
    return card;
  });
};


export function AdminDataProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>([]);
  const [requests, setRequests] = useState<PaymentRequest[]>([]);
  const [cards, setCards] = useState<Card[]>([]);
  const [sessionCards, setSessionCards] = useState<Card[]>([]);

  useEffect(() => {
    // Load initial data from localStorage or fallback to mock data
    const initialUsers = getFromLocalStorage('users', mockUsers);
    const initialRequests = getFromLocalStorage('paymentRequests', mockPaymentRequests);
    const storedCards = getFromLocalStorage('cards', getMockCards());
    
    setUsers(initialUsers);
    setRequests(initialRequests);
    setCards(storedCards);

    // If localStorage is empty, populate it with mock data
    if (!window.localStorage.getItem('users')) {
      setInLocalStorage('users', mockUsers);
    }
    if (!window.localStorage.getItem('paymentRequests')) {
      setInLocalStorage('paymentRequests', mockPaymentRequests);
    }
     if (!window.localStorage.getItem('cards')) {
      // Store a version of cards without large image data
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
  
  const addRequest = useCallback((requestData: Omit<PaymentRequest, 'id' | 'date' | 'status'>) => {
    setRequests(prevRequests => {
      const newRequest: PaymentRequest = {
        ...requestData,
        id: `payment-${Date.now()}`,
        date: new Date(),
        status: 'pending',
      };
      const newRequests = [newRequest, ...prevRequests];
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
    const newCard: Card = {
      ...newCardData,
      id: `card-${Date.now()}-${Math.random()}`
    };
    
    // Add to session cards for immediate display
    setSessionCards(prev => [newCard, ...prev]);

    // Also add to the main cards list and persist to localStorage
    setCards(prev => {
        const newCards = [newCard, ...prev];
        setInLocalStorage('cards', getCardsForStorage(newCards));
        return newCards;
    });
  }, []);

  const updateCard = useCallback((updatedCard: Card) => {
    // Update session-only cards
    setSessionCards(prev => prev.map(c => c.id === updatedCard.id ? updatedCard : c));

    // Update the main persisted card list
    setCards((prevCards) => {
      const newCards = prevCards.map((c) => (c.id === updatedCard.id ? updatedCard : c));
      setInLocalStorage('cards', getCardsForStorage(newCards));
      return newCards;
    });
  }, []);

  const deleteCard = useCallback((cardId: string) => {
    // Remove from session cards
    setSessionCards(prev => prev.filter((c) => c.id !== cardId));

    // Remove from main persisted cards
    setCards((prevCards) => {
      const newCards = prevCards.filter((c) => c.id !== cardId);
      // Check if a card was actually removed from the persisted list
      if (newCards.length < prevCards.length) { 
        setInLocalStorage('cards', getCardsForStorage(newCards));
      }
      return newCards;
    });
  }, []);

  // Combine session and persisted cards for display, giving priority to session cards
  const combinedCards = useMemo(() => {
    const cardMap = new Map<string, Card>();
    // Add persisted cards first
    cards.forEach(card => cardMap.set(card.id, card));
    // Overwrite with session cards (which are newer or updated)
    sessionCards.forEach(card => cardMap.set(card.id, card));
    return Array.from(cardMap.values());
  }, [cards, sessionCards]);


  const value = useMemo(() => ({ 
    users, 
    requests, 
    cards: combinedCards, 
    updateUser, 
    deleteUser, 
    updateRequest, 
    approveRequest, 
    addRequest,
    addCard, 
    updateCard,
    deleteCard,
  }), [users, requests, combinedCards, updateUser, deleteUser, updateRequest, approveRequest, addRequest, addCard, updateCard, deleteCard]);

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
