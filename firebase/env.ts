import type { FirebaseOptions } from "firebase/app";

const FIREBASE_ENV_KEYS = [
  "NEXT_PUBLIC_FIREBASE_API_KEY",
  "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
  "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
  "NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET",
  "NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID",
  "NEXT_PUBLIC_FIREBASE_APP_ID",
] as const;

export type FirebaseEnvKey = (typeof FIREBASE_ENV_KEYS)[number];

/**
 * Static env access — required so Next.js inlines NEXT_PUBLIC_* values
 * into the client bundle. Dynamic `process.env[key]` only works on the server.
 */
const FIREBASE_ENV: Record<FirebaseEnvKey, string | undefined> = {
  NEXT_PUBLIC_FIREBASE_API_KEY: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  NEXT_PUBLIC_FIREBASE_PROJECT_ID: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET:
    process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID:
    process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  NEXT_PUBLIC_FIREBASE_APP_ID: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

function readEnv(key: FirebaseEnvKey): string | undefined {
  const value = FIREBASE_ENV[key]?.trim();
  return value && value.length > 0 ? value : undefined;
}

/** Returns env keys that are missing or empty. */
export function getMissingFirebaseEnvKeys(): FirebaseEnvKey[] {
  return FIREBASE_ENV_KEYS.filter((key) => !readEnv(key));
}

/** Whether all required Firebase env vars are present. */
export function isFirebaseConfigured(): boolean {
  return getMissingFirebaseEnvKeys().length === 0;
}

/**
 * Builds Firebase client config from environment variables.
 * Throws with a actionable message when configuration is incomplete.
 */
export function getFirebaseConfig(): FirebaseOptions {
  const missing = getMissingFirebaseEnvKeys();

  if (missing.length > 0) {
    throw new Error(
      `Missing Firebase environment variables: ${missing.join(", ")}. ` +
        "Copy .env.example to .env.local and add your Firebase project credentials.",
    );
  }

  return {
    apiKey: readEnv("NEXT_PUBLIC_FIREBASE_API_KEY")!,
    authDomain: readEnv("NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN")!,
    projectId: readEnv("NEXT_PUBLIC_FIREBASE_PROJECT_ID")!,
    storageBucket: readEnv("NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET")!,
    messagingSenderId: readEnv("NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID")!,
    appId: readEnv("NEXT_PUBLIC_FIREBASE_APP_ID")!,
  };
}
