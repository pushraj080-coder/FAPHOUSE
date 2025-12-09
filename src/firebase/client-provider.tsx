'use client';
import { initializeFirebase, type FirebaseContextValue } from '.';
import { FirebaseProvider } from './provider';
import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

// This provider is responsible for initializing Firebase on the client side.
// It should be used as a wrapper around the root layout of the application.
// It ensures that Firebase is initialized only once.
export const FirebaseClientProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [firebaseContext, setFirebaseContext] = useState<FirebaseContextValue | null>(null);

  useEffect(() => {
    const { firebaseApp, firestore, auth } = initializeFirebase();
    setFirebaseContext({ firebaseApp, firestore, auth });
  }, []);
  
  if (!firebaseContext) {
    // You can return a loader here if you want.
    // For now, returning null which will render nothing until Firebase is initialized.
    return (
      <div className="flex items-center justify-center h-screen">
          <Skeleton className="w-full h-full" />
      </div>
    );
  }

  return (
    <FirebaseProvider
      firebaseApp={firebaseContext.firebaseApp}
      firestore={firebaseContext.firestore}
      auth={firebaseContext.auth}
    >
      {children}
    </FirebaseProvider>
  );
};
