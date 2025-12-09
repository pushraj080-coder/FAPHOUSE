// src/firebase/firestore/use-doc.tsx
'use client';
import {
  doc,
  DocumentReference,
  onSnapshot,
  FirestoreError,
  DocumentData,
} from 'firebase/firestore';
import { useEffect, useState, useMemo } from 'react';
import { useFirestore } from '../provider';
import { errorEmitter } from '../error-emitter';
import { FirestorePermissionError } from '../errors';

interface DocHook<T> {
  data: T | null;
  loading: boolean;
  error: FirestoreError | null;
}

export function useDoc<T>(
  path: string,
  ...pathSegments: string[]
): DocHook<T> {
  const db = useFirestore();
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<FirestoreError | null>(null);

  const docRef = useMemo(() => {
    if (!path) return null;
    try {
      return doc(db, path, ...pathSegments) as DocumentReference<T>;
    } catch (e) {
      console.error('Error creating document reference:', e);
      setError(
        new FirestoreError(
          'invalid-argument',
          'Invalid path provided to useDoc.'
        )
      );
      return null;
    }
  }, [db, path, ...pathSegments]);

  useEffect(() => {
    if (!docRef) {
      setLoading(false);
      return;
    }

    setLoading(true);

    const unsubscribe = onSnapshot(
      docRef,
      (snapshot) => {
        const docData = snapshot.data({
          serverTimestamps: 'estimate',
        }) as T | undefined;
        setData(docData ?? null);
        setLoading(false);
        setError(null);
      },
      (err: FirestoreError) => {
        const permissionError = new FirestorePermissionError({
          path: docRef.path,
          operation: 'get',
        });
        errorEmitter.emit('permission-error', permissionError);
        setError(err);
        setLoading(false);
        setData(null);
      }
    );

    return () => unsubscribe();
  }, [docRef]);

  return { data, loading, error };
}
