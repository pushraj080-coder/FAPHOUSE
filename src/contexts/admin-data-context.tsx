'use client';
import { mockPaymentRequests, mockUsers } from '@/lib/data';
import type { PaymentRequest, User } from '@/lib/types';
import { createContext, useContext, useState, type ReactNode } from 'react';

export type AdminDataContextType = {
  users: User[];
  requests: PaymentRequest[];
  updateUser: (user: User) => void;
  updateRequest: (request: PaymentRequest) => void;
  approveRequest: (requestId: string) => void;
};

const AdminDataContext = createContext<AdminDataContextType | undefined>(undefined);

export function AdminDataProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [requests, setRequests] = useState<PaymentRequest[]>(mockPaymentRequests);

  const updateUser = (updatedUser: User) => {
    setUsers((prevUsers) => prevUsers.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
  };

  const updateRequest = (updatedRequest: PaymentRequest) => {
    setRequests((prevRequests) =>
      prevRequests.map((r) => (r.id === updatedRequest.id ? updatedRequest : r))
    );
  };
  
  const approveRequest = (requestId: string) => {
    const request = requests.find(r => r.id === requestId);
    if (!request || request.status !== 'pending') return;

    // Update user balance
    setUsers(prevUsers => prevUsers.map(user => {
      if (user.id === request.user.id) {
        return { ...user, balance: user.balance + request.amount };
      }
      return user;
    }));

    // Update request status
    setRequests(prevRequests => prevRequests.map(r => 
      r.id === requestId ? { ...r, status: 'approved' } : r
    ));
  };


  return (
    <AdminDataContext.Provider value={{ users, requests, updateUser, updateRequest, approveRequest }}>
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
