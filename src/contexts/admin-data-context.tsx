'use client';
import { getMockCards, mockPaymentRequests, mockUsers, mockNotifications, mockOrders } from '@/lib/data';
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
  addOrder: (orderData: Omit<Order, 'id' | 'date' | 'status'>) => void;
};

const AdminDataContext = createContext<AdminDataContextType | undefined>(undefined);

const initialMockCards = getMockCards();

const getFromLocalStorage = <T,>(key: string, fallback: T): T => {
  if (typeof window === 'undefined') {
    return fallback;
  }
  try {
    const item = window.localStorage.getItem(key);
    // If the key is 'cards', always start with the fresh data from getMockCards() to ensure consistency.
    if (key === 'cards') {
        setInLocalStorage('cards', initialMockCards);
        return initialMockCards as T;
    }
    if (item === null) {
      // If nothing is in local storage, set it with the fallback (initial mock data)
      setInLocalStorage(key, fallback);
      return fallback;
    }
    // JSON parser with a reviver to correctly parse date strings
    return JSON.parse(item, (k, v) => {
      if (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}.\d{3}Z$/.test(v)) {
        return new Date(v);
      }
      return v;
    });
  } catch (error) {
    console.warn(`Error reading ${key} from localStorage`, error);
    // On error, reset to the default data
    if (key === 'cards') {
      setInLocalStorage('cards', initialMockCards);
      return initialMockCards as T;
    }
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

export function AdminDataProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>([]);
  const [requests, setRequests] = useState<PaymentRequest[]>([]);
  const [cards, setCards] = useState<Card[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    // Load initial data from localStorage or fallback to mock data from data.ts
    // The getFromLocalStorage function now handles populating local storage if it's empty
    setUsers(getFromLocalStorage('users', mockUsers));
    setRequests(getFromLocalStorage('paymentRequests', mockPaymentRequests));
    setCards(getFromLocalStorage('cards', initialMockCards));
    setNotifications(getFromLocalStorage('notifications', mockNotifications));
    setOrders(getFromLocalStorage('orders', mockOrders));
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
    setCards(prev => {
        const newCards = [newCard, ...prev];
        setInLocalStorage('cards', newCards);
        return newCards;
    });
  }, []);

  const updateCard = useCallback((updatedCard: Card) => {
    setCards((prevCards) => {
      const newCards = prevCards.map((c) => (c.id === updatedCard.id ? updatedCard : c));
      setInLocalStorage('cards', newCards);
      return newCards;
    });
  }, []);

  const deleteCard = useCallback((cardId: string) => {
    setCards((prevCards) => {
      const newCards = prevCards.filter((c) => c.id !== cardId);
      setInLocalStorage('cards', newCards);
      return newCards;
    });
  }, []);

  const updateOrder = useCallback((updatedOrder: Order) => {
    setOrders((prevOrders) => {
      const newOrders = prevOrders.map((o) => (o.id === updatedOrder.id ? updatedOrder : o));
      setInLocalStorage('orders', newOrders);
      return newOrders;
    });
  }, []);

  const addOrder = useCallback((orderData: Omit<Order, 'id' | 'date' | 'status'>) => {
    setOrders(prevOrders => {
      const newOrder: Order = {
        ...orderData,
        id: `order-${Date.now()}`,
        date: new Date(),
        status: 'new',
      };
      const newOrders = [newOrder, ...prevOrders];
      setInLocalStorage('orders', newOrders);
      return newOrders;
    });
  }, []);

  const value = useMemo(() => ({ 
    users, 
    requests, 
    cards, 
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
    addOrder,
  }), [users, requests, cards, notifications, orders, updateUser, deleteUser, updateRequest, approveRequest, addRequest, addCard, updateCard, deleteCard, addNotification, markNotificationAsRead, updateOrder, addOrder]);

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
