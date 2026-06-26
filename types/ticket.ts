import type { Timestamp } from "firebase/firestore";

export const TICKET_STATUSES = [
  "Open",
  "In Progress",
  "Resolved",
  "Closed",
] as const;
export type TicketStatus = (typeof TICKET_STATUSES)[number];

export const TICKET_PRIORITIES = ["Low", "Medium", "High"] as const;
export type TicketPriority = (typeof TICKET_PRIORITIES)[number];

export interface Ticket {
  id: string;
  fullName: string;
  email: string;
  department: string;
  title: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
  assignedToId: string | null;
  assignedToName: string | null;
  createdAt: Date;
  updatedAt: Date;
  resolvedAt: Date | null;
  closedAt: Date | null;
  resolutionTimeMinutes: number | null;
}

/** Firestore document shape before client-side date conversion */
export interface TicketDocument {
  fullName: string;
  email: string;
  department: string;
  title: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
  assignedToId?: string | null;
  assignedToName?: string | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  resolvedAt: Timestamp | null;
  closedAt?: Timestamp | null;
  resolutionTimeMinutes: number | null;
}

export interface CreateTicketInput {
  fullName: string;
  email: string;
  department: string;
  title: string;
  description: string;
  priority: TicketPriority;
  assignedToId?: string | null;
}

export interface UpdateTicketStatusInput {
  status: TicketStatus;
}
