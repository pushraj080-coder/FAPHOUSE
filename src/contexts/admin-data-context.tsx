'use client';
import { mockPaymentRequests, mockUsers, getMockCards, mockNotifications, mockOrders } from '@/lib/data';
import type { PaymentRequest, User, Card, Notification, Order } from '@/lib/types';
import { createContext, useContext, useState, type ReactNode, useEffect, useCallback, useMemo } from 'react';

export type AdminDataContextType = {
  users: User[];
  requests: PaymentRequest[];
  cards: Card[];
  notifications: Notification[];
  orders: Order[];
  updateUser: (user: Partial<User> & { id: string }) => void;
  deleteUser: (userId: string) => void;
  updateRequest: (request: PaymentRequest) => void;
  approveRequest: (requestId: string) => void;
  addRequest: (requestData: Omit<PaymentRequest, 'id' | 'date' | 'status'>) => void;
  addCard: (card: Omit<Card, 'id'>) => void;
  updateCard: (card: Card) => void;
  deleteCard: (cardId: string) => void;
  addNotification: (notification: Omit<Notification, 'id' | 'date' | 'read'>) => void;
  markNotificationAsRead: (notificationId: string) => void;
  updateOrder: (order: Order) => void;
};

const AdminDataContext = createContext<AdminDataContextType | undefined>(undefined);

const getFromLocalStorage = <T,>(key: string, fallback: T): T => {
  if (typeof window === 'undefined') {
    return fallback;
  }
  try {
    const item = window.localStorage.getItem(key);
    if (item === null) return fallback;
    // JSON parser with a reviver to correctly parse date strings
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

// Function to remove large base64 image data before storing
const getCardsForStorage = (cards: Card[]) => {
  return cards.map(card => {
    // Only strip large image data URIs, not regular URLs
    if (card.imageUrl && card.imageUrl.startsWith('data:image') && card.imageUrl.length > 50000) {
      const { imageUrl, ...rest } = card;
      // Return a special value or empty string to indicate missing image
      return {...rest, imageUrl: 'local-storage-stripped'}; 
    }
    return card;
  });
};


export function AdminDataProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>([]);
  const [requests, setRequests] = useState<PaymentRequest[]>([]);
  const [cards, setCards] = useState<Card[]>([]);
  const [sessionCards, setSessionCards] = useState<Map<string, Card>>(new Map());
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    // Load initial data from localStorage or fallback to mock data
    setUsers(getFromLocalStorage('users', mockUsers));
    setRequests(getFromLocalStorage('paymentRequests', mockPaymentRequests));
    const storedCards = getFromLocalStorage('cards', getMockCards());
    setCards(storedCards.map(c => c.imageUrl === 'local-storage-stripped' ? {...c, imageUrl: ''} : c));
    setNotifications(getFromLocalStorage('notifications', mockNotifications));
    setOrders(getFromLocalStorage('orders', mockOrders));

    // If localStorage is empty, populate it with mock data
    if (window.localStorage.getItem('users') === null) {
      setInLocalStorage('users', mockUsers);
    }
    if (window.localStorage.getItem('paymentRequests') === null) {
      setInLocalStorage('paymentRequests', mockPaymentRequests);
    }
     if (window.localStorage.getItem('cards') === null) {
      setInLocalStorage('cards', getCardsForStorage(getMockCards()));
    }
    if (window.localStorage.getItem('notifications') === null) {
      setInLocalStorage('notifications', mockNotifications);
    }
    if (window.localStorage.getItem('orders') === null) {
      setInLocalStorage('orders', mockOrders);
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

  const addNotification = useCallback((notificationData: Omit<Notification, 'id' | 'date' | 'read'>) => {
    setNotifications(prev => {
      const newNotification: Notification = {
        ...notificationData,
        id: `notif-${Date.now()}`,
        date: new Date(),
        read: false
      };
      const newNotifications = [newNotification, ...prev];
      setInLocalStorage('notifications', newNotifications);
      return newNotifications;
    });
  }, []);

  const markNotificationAsRead = useCallback((notificationId: string) => {
    setNotifications(prev => {
      const newNotifications = prev.map(n => n.id === notificationId ? {...n, read: true} : n);
      setInLocalStorage('notifications', newNotifications);
      return newNotifications;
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
      addNotification({
        userId: targetUserId,
        title: 'Payment Approved',
        description: `Your deposit of $${request.amount.toFixed(2)} has been approved.`,
      })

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
  }, [addNotification]);

  const addCard = useCallback((newCardData: Omit<Card, 'id'>) => {
    const newCard: Card = {
      ...newCardData,
      id: `card-${Date.now()}-${Math.random()}`
    };
    setSessionCards(prev => new Map(prev).set(newCard.id, newCard));
    setCards(prev => [newCard, ...prev]);
  }, []);

  const updateCard = useCallback((updatedCard: Card) => {
    setSessionCards(prev => new Map(prev).set(updatedCard.id, updatedCard));
    setCards((prevCards) => {
      const newCards = prevCards.map((c) => (c.id === updatedCard.id ? updatedCard : c));
      setInLocalStorage('cards', getCardsForStorage(newCards));
      return newCards;
    });
  }, []);

  const deleteCard = useCallback((cardId: string) => {
    setSessionCards(prev => {
        const newMap = new Map(prev);
        newMap.delete(cardId);
        return newMap;
    });
    setCards((prevCards) => {
      const newCards = prevCards.filter((c) => c.id !== cardId);
      setInLocalStorage('cards', getCardsForStorage(newCards));
      return newCards;
    });
  }, []);

  const combinedCards = useMemo(() => {
    const cardMap = new Map<string, Card>();
    cards.forEach(card => cardMap.set(card.id, card));
    sessionCards.forEach(card => cardMap.set(card.id, card));
    return Array.from(cardMap.values()).sort((a,b) => (b.id > a.id ? 1 : -1));
  }, [cards, sessionCards]);

  const updateOrder = useCallback((updatedOrder: Order) => {
    setOrders((prevOrders) => {
      const newOrders = prevOrders.map((o) => (o.id === updatedOrder.id ? updatedOrder : o));
      setInLocalStorage('orders', newOrders);
      return newOrders;
    });
  }, []);


  const value = useMemo(() => ({ 
    users, 
    requests, 
    cards: combinedCards, 
    notifications,
    orders,
    updateUser, 
    deleteUser, 
    updateRequest, 
    approveRequest, 
    addRequest,
    addCard, 
    updateCard,
    deleteCard,
    addNotification,
    markNotificationAsRead,
    updateOrder,
  }), [users, requests, combinedCards, notifications, orders, updateUser, deleteUser, updateRequest, approveRequest, addRequest, addCard, updateCard, deleteCard, addNotification, markNotificationAsRead, updateOrder]);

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
