import type { DocumentData, QueryDocumentSnapshot, Timestamp } from "firebase/firestore";

import type { Ticket, TicketDocument, TicketStatus } from "@/types/ticket";

function toDate(value: Timestamp | null | undefined): Date | null {
  if (!value) return null;
  return value.toDate();
}

const VALID_STATUSES: TicketStatus[] = [
  "Open",
  "In Progress",
  "Resolved",
  "Closed",
];

function normalizeStatus(status: string): TicketStatus {
  if (VALID_STATUSES.includes(status as TicketStatus)) {
    return status as TicketStatus;
  }
  return "Open";
}

/** Converts a Firestore snapshot into a typed Ticket domain model. */
export function mapTicketSnapshot(
  snapshot: QueryDocumentSnapshot<DocumentData>,
): Ticket {
  const data = snapshot.data() as TicketDocument;

  return {
    id: snapshot.id,
    fullName: data.fullName,
    email: data.email,
    department: data.department,
    title: data.title,
    description: data.description,
    priority: data.priority,
    status: normalizeStatus(data.status),
    assignedToId: data.assignedToId ?? null,
    assignedToName: data.assignedToName ?? null,
    createdAt: toDate(data.createdAt) ?? new Date(),
    updatedAt: toDate(data.updatedAt) ?? new Date(),
    resolvedAt: toDate(data.resolvedAt),
    closedAt: toDate(data.closedAt),
    resolutionTimeMinutes: data.resolutionTimeMinutes,
  };
}
