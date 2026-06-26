import {
  addDoc,
  collection,
  doc,
  serverTimestamp,
  Timestamp,
  updateDoc,
} from "firebase/firestore";

import { getEmployeeById } from "@/constants/employees";
import { FIRESTORE_COLLECTIONS } from "@/firebase/collections";
import { getFirestoreDb } from "@/firebase/config";
import { isFirebaseConfigured } from "@/firebase/env";
import type { CreateTicketInput, TicketStatus } from "@/types/ticket";
import { calculateResolutionTimeMinutes } from "@/utils/resolution";

function assertFirebaseConfigured(): void {
  if (!isFirebaseConfigured()) {
    throw new Error(
      "Firebase is not configured. Please check your environment variables.",
    );
  }
}

function getTicketsCollection() {
  assertFirebaseConfigured();
  return collection(getFirestoreDb(), FIRESTORE_COLLECTIONS.tickets);
}

function getTicketDocument(ticketId: string) {
  assertFirebaseConfigured();
  return doc(getFirestoreDb(), FIRESTORE_COLLECTIONS.tickets, ticketId);
}

function resolveAssignee(assignedToId?: string | null) {
  if (!assignedToId) {
    return { assignedToId: null, assignedToName: null };
  }

  const employee = getEmployeeById(assignedToId);
  if (!employee) {
    throw new Error("Selected employee was not found.");
  }

  return {
    assignedToId: employee.id,
    assignedToName: employee.name,
  };
}

export async function createTicket(input: CreateTicketInput): Promise<string> {
  const assignee = resolveAssignee(input.assignedToId);

  const docRef = await addDoc(getTicketsCollection(), {
    fullName: input.fullName,
    email: input.email,
    department: input.department,
    title: input.title,
    description: input.description,
    priority: input.priority,
    status: assignee.assignedToId ? "In Progress" : "Open",
    assignedToId: assignee.assignedToId,
    assignedToName: assignee.assignedToName,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    resolvedAt: null,
    closedAt: null,
    resolutionTimeMinutes: null,
  });

  return docRef.id;
}

export async function assignTicket(
  ticketId: string,
  employeeId: string | null,
): Promise<void> {
  const assignee = resolveAssignee(employeeId);

  await updateDoc(getTicketDocument(ticketId), {
    assignedToId: assignee.assignedToId,
    assignedToName: assignee.assignedToName,
    status: assignee.assignedToId ? "In Progress" : "Open",
    updatedAt: serverTimestamp(),
  });
}

export async function updateTicketStatus(
  ticketId: string,
  status: TicketStatus,
): Promise<void> {
  if (status === "Resolved") {
    throw new Error(
      "Use markTicketResolved() when setting status to Resolved.",
    );
  }

  if (status === "Closed") {
    throw new Error("Use markTicketClosed() when setting status to Closed.");
  }

  await updateDoc(getTicketDocument(ticketId), {
    status,
    updatedAt: serverTimestamp(),
  });
}

export async function markTicketResolved(
  ticketId: string,
  createdAt: Date,
): Promise<void> {
  const resolvedAt = new Date();
  const resolutionTimeMinutes = calculateResolutionTimeMinutes(
    createdAt,
    resolvedAt,
  );

  await updateDoc(getTicketDocument(ticketId), {
    status: "Resolved",
    resolvedAt: Timestamp.fromDate(resolvedAt),
    resolutionTimeMinutes,
    updatedAt: serverTimestamp(),
  });
}

export async function markTicketClosed(ticketId: string): Promise<void> {
  await updateDoc(getTicketDocument(ticketId), {
    status: "Closed",
    closedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}
