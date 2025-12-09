import { getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getFirebaseConfig } from './config';
import {
  FirebaseProvider,
  useAuth as useFirebaseAuth,
  useFirebase,
  useFirebaseApp,
  useFirestore,
} from './provider';
import { useUser } from './auth/use-user';
import { useDoc } from './firestore/use-doc';
import { FirebaseClientProvider } from './client-provider';

export interface FirebaseContextValue {
  firebaseApp: FirebaseApp;
  firestore: Firestore;
  auth: Auth;
}

function initializeFirebase(): FirebaseContextValue {
  const firebaseConfig = getFirebaseConfig();
  const apps = getApps();
  const firebaseApp =
    apps.find((app) => app.name === firebaseConfig.projectId) ||
    initializeApp(firebaseConfig, firebaseConfig.projectId);
  const firestore = getFirestore(firebaseApp);
  const auth = getAuth(firebaseApp);

  return { firebaseApp, firestore, auth };
}

export {
  FirebaseProvider,
  FirebaseClientProvider,
  initializeFirebase,
  useDoc,
  useUser,
  useFirebase,
  useFirebaseApp,
  useFirestore,
};

// Renaming the auth hook to avoid conflict with the context provider hook
export const useAuth = useFirebaseAuth;
