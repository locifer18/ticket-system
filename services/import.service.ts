import {
  collection,
  doc,
  serverTimestamp,
  writeBatch,
} from "firebase/firestore";

import { FIRESTORE_COLLECTIONS } from "@/firebase/collections";
import { getFirestoreDb } from "@/firebase/config";
import { isFirebaseConfigured } from "@/firebase/env";
import { IMPORT_CHUNK_SIZE } from "@/features/import/constants";
import type { ValidatedImportRecord } from "@/types/import";

function assertFirebaseConfigured(): void {
  if (!isFirebaseConfigured()) {
    throw new Error(
      "Firebase is not configured. Please check your environment variables.",
    );
  }
}

/**
 * Commits up to 500 tickets in a single Firestore WriteBatch.
 * Never call with more than IMPORT_CHUNK_SIZE records.
 */
export async function batchInsertTickets(
  records: ValidatedImportRecord[],
): Promise<void> {
  assertFirebaseConfigured();

  if (records.length === 0) return;

  if (records.length > IMPORT_CHUNK_SIZE) {
    throw new Error(
      `Batch size ${records.length} exceeds Firestore limit of ${IMPORT_CHUNK_SIZE}.`,
    );
  }

  const db = getFirestoreDb();
  const batch = writeBatch(db);
  const ticketsRef = collection(db, FIRESTORE_COLLECTIONS.tickets);

  for (const record of records) {
    const ticketRef = doc(ticketsRef);

    batch.set(ticketRef, {
      fullName: record.fullName,
      email: record.email,
      department: record.department,
      title: record.title,
      description: record.description,
      priority: record.priority,
      status: "Open",
      assignedToId: null,
      assignedToName: null,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      resolvedAt: null,
      closedAt: null,
      resolutionTimeMinutes: null,
    });
  }

  await batch.commit();
}
