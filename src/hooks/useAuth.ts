'use client';

import { useSyncExternalStore } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '@/lib/firebase/config';

interface AuthSnapshot {
  user: User | null;
  loading: boolean;
}

// Initial state: If we have a cached user, we can start as not loading.
// However, Firebase SDK takes a moment to initialize.
let snapshot: AuthSnapshot = {
  user: auth.currentUser,
  loading: true, // Always start as loading to prevent race conditions during route changes
};

const subscribers = new Set<() => void>();
let unsubscribeAuth: (() => void) | null = null;

function emitChange() {
  subscribers.forEach((callback) => callback());
}

function ensureAuthListener() {
  if (unsubscribeAuth) return;

  unsubscribeAuth = onAuthStateChanged(auth, (firebaseUser) => {
    snapshot = {
      user: firebaseUser,
      loading: false,
    };
    emitChange();
  });
}

function subscribe(callback: () => void) {
  subscribers.add(callback);
  ensureAuthListener();

  return () => {
    subscribers.delete(callback);
    if (subscribers.size === 0 && unsubscribeAuth) {
      unsubscribeAuth();
      unsubscribeAuth = null;
    }
  };
}

function getSnapshot() {
  return snapshot;
}

export function useAuth() {
  const store = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  
  // Expose an immediate update for the login flow
  const forceRefresh = () => {
    snapshot = { user: auth.currentUser, loading: false };
    emitChange();
  };

  return { ...store, forceRefresh };
}
