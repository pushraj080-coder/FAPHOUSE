'use client';
import { mockUser } from '@/lib/data';
import type { User } from '@/lib/types';

// This is a mock authentication hook.
// In a real application, this would interact with an auth provider.
export const useAuth = (): { user: User | null; loading: boolean } => {
  return {
    user: mockUser,
    loading: false,
  };
};
