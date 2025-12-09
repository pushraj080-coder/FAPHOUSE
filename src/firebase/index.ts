import { getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getFirebaseConfig } from './config';
import {
  FirebaseProvider,
  useAuth,
  useFirebase,
  useFirebaseApp,
  useFirestore,
} from './provider';
import { useUser } from './auth/use-user';
import { useDoc } from './firestore/use-doc';
import { FirebaseClientProvider } from './client-provider';

function initializeFirebase() {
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
  useAuth,
};
