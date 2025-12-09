'use client';
import { FirebaseApp } from 'firebase/app';
import { createContext, useContext } from 'react';
import { Auth } from 'firebase/auth';
import { Firestore } from 'firebase/firestore';
import { FirebaseErrorListener } from '@/components/firebase-error-listener';

export interface FirebaseContextValue {
  firebaseApp: FirebaseApp;
  firestore: Firestore;
  auth: Auth;
}

// Create the context with an undefined initial value
const FirebaseContext = createContext<FirebaseContextValue | undefined>(
  undefined
);

export const FirebaseProvider = ({
  children,
  ...value
}: { children: React.ReactNode } & FirebaseContextValue) => {
  return (
    <FirebaseContext.Provider value={value}>
      {children}
      <FirebaseErrorListener />
    </FirebaseContext.Provider>
  );
};

// Custom hook to use the Firebase context
export const useFirebase = () => {
  const context = useContext(FirebaseContext);
  if (context === undefined) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
};

// Custom hook to get the Firebase app instance
export const useFirebaseApp = () => useFirebase().firebaseApp;

// Custom hook to get the Firestore instance
export const useFirestore = () => useFirebase().firestore;

// Custom hook to get the Auth instance
export const useAuth = () => useFirebase().auth;
