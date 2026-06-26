import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getFirestore, type Firestore } from "firebase/firestore";

import { getFirebaseConfig } from "@/firebase/env";

let firestoreInstance: Firestore | undefined;

function initializeFirebaseApp(): FirebaseApp {
  if (getApps().length > 0) {
    return getApp();
  }

  return initializeApp(getFirebaseConfig());
}

/**
 * Returns a singleton Firestore instance.
 * Initialization is lazy so the app can build without .env.local present.
 */
export function getFirestoreDb(): Firestore {
  if (!firestoreInstance) {
    firestoreInstance = getFirestore(initializeFirebaseApp());
  }

  return firestoreInstance;
}
