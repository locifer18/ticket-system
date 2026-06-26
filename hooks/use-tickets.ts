"use client";

import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { useEffect, useState } from "react";

import { FIRESTORE_COLLECTIONS } from "@/firebase/collections";
import { getFirestoreDb } from "@/firebase/config";
import { isFirebaseConfigured } from "@/firebase/env";
import { mapTicketSnapshot } from "@/firebase/mappers";
import type { Ticket } from "@/types/ticket";

interface UseTicketsResult {
  tickets: Ticket[];
  isLoading: boolean;
  error: string | null;
}

export function useTickets(): UseTicketsResult {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isFirebaseConfigured()) {
      setTickets([]);
      setIsLoading(false);
      setError("Firebase is not configured.");
      return;
    }

    const ticketsQuery = query(
      collection(getFirestoreDb(), FIRESTORE_COLLECTIONS.tickets),
      orderBy("createdAt", "desc"),
    );

    const unsubscribe = onSnapshot(
      ticketsQuery,
      (snapshot) => {
        setTickets(snapshot.docs.map(mapTicketSnapshot));
        setIsLoading(false);
        setError(null);
      },
      (snapshotError) => {
        setError(snapshotError.message);
        setIsLoading(false);
      },
    );

    return unsubscribe;
  }, []);

  return { tickets, isLoading, error };
}
