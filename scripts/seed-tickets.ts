/**
 * Firestore seed script — similar to Prisma's `prisma db seed`.
 *
 * Usage:
 *   npm run seed
 *
 * Requires `.env.local` with Firebase credentials.
 * Safe to re-run: each run creates NEW documents (does not dedupe).
 */

import { config } from "dotenv";
import { resolve } from "node:path";
import { initializeApp } from "firebase/app";
import {
  collection,
  doc,
  getFirestore,
  Timestamp,
  writeBatch,
} from "firebase/firestore";

import { DEPARTMENTS } from "../constants/departments";
import { EMPLOYEES } from "../constants/employees";
import {
  TICKET_PRIORITIES,
  TICKET_STATUSES,
  type TicketPriority,
  type TicketStatus,
} from "../types/ticket";

config({ path: resolve(process.cwd(), ".env.local") });

const TICKET_COUNT = 25;

const NAMES = [
  { fullName: "Sarah Chen", email: "sarah.chen@acme.com" },
  { fullName: "Marcus Johnson", email: "marcus.j@acme.com" },
  { fullName: "Priya Sharma", email: "priya.sharma@acme.com" },
  { fullName: "James O'Brien", email: "james.obrien@acme.com" },
  { fullName: "Elena Rodriguez", email: "elena.r@acme.com" },
  { fullName: "David Kim", email: "david.kim@acme.com" },
  { fullName: "Aisha Patel", email: "aisha.patel@acme.com" },
  { fullName: "Tom Wilson", email: "tom.wilson@acme.com" },
  { fullName: "Nina Kowalski", email: "nina.k@acme.com" },
  { fullName: "Chris Taylor", email: "chris.taylor@acme.com" },
];

const TITLES = [
  "Cannot access VPN from remote office",
  "Payroll portal showing incorrect tax deductions",
  "Marketing site hero image not loading on mobile",
  "API rate limits blocking integration tests",
  "New hire laptop provisioning delayed",
  "Invoice export fails for Q4 reports",
  "CRM sync dropping lead records overnight",
  "Design system button contrast accessibility issue",
  "Slack notifications not reaching #support channel",
  "SSO login loop on staging environment",
  "Printer driver incompatible with Windows 11",
  "Contract template missing legal clause v3.2",
  "Dashboard charts showing stale data",
  "Email campaign scheduler stuck in pending",
  "Warehouse inventory count mismatch",
  "Mobile app crashes on ticket submission",
  "Expense reimbursement form validation error",
  "Conference room booking calendar out of sync",
  "Database backup job failed silently",
  "Customer portal password reset emails delayed",
  "Sales pipeline report missing closed deals",
  "Onboarding checklist not assigning tasks",
  "Firewall rule blocking internal API calls",
  "Brand guidelines PDF download returns 404",
  "Time-off request approval notifications missing",
];

function getFirebaseConfig() {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  const authDomain = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN;
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const storageBucket = process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET;
  const messagingSenderId = process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID;
  const appId = process.env.NEXT_PUBLIC_FIREBASE_APP_ID;

  if (!apiKey || !authDomain || !projectId || !storageBucket || !messagingSenderId || !appId) {
    throw new Error(
      "Missing Firebase env vars. Ensure .env.local exists and restart after editing.",
    );
  }

  return { apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId };
}

function pick<T>(items: readonly T[], index: number): T {
  return items[index % items.length];
}

function daysAgo(days: number, hour = 10): Date {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(hour, (days * 7) % 60, 0, 0);
  return date;
}

function buildSeedTicket(index: number) {
  const person = pick(NAMES, index);
  const department = pick(DEPARTMENTS, index);
  const priority = pick(TICKET_PRIORITIES, index + 2) as TicketPriority;
  const status = pick(TICKET_STATUSES, index) as TicketStatus;
  const title = TITLES[index % TITLES.length];
  const createdAt = daysAgo(28 - index, 9 + (index % 8));

  const employee =
    status === "Open" && index % 4 === 0
      ? null
      : pick(EMPLOYEES, index);

  let resolvedAt: Date | null = null;
  let closedAt: Date | null = null;
  let resolutionTimeMinutes: number | null = null;

  if (status === "Resolved" || status === "Closed") {
    resolutionTimeMinutes = 30 + ((index * 47) % 2880);
    resolvedAt = new Date(createdAt.getTime() + resolutionTimeMinutes * 60_000);
  }

  if (status === "Closed" && resolvedAt) {
    closedAt = new Date(resolvedAt.getTime() + 60 * 60_000);
  }

  const updatedAt = closedAt ?? resolvedAt ?? daysAgo(Math.max(0, 28 - index - 1), 14);

  return {
    fullName: person.fullName,
    email: person.email,
    department,
    title,
    description: `${title}. Reported by ${person.fullName} from ${department}. Please investigate and provide an update.`,
    priority,
    status,
    assignedToId: employee?.id ?? null,
    assignedToName: employee?.name ?? null,
    createdAt,
    updatedAt,
    resolvedAt,
    closedAt,
    resolutionTimeMinutes,
  };
}

async function seed() {
  console.log(`🌱 Seeding ${TICKET_COUNT} tickets to Firestore...\n`);

  const app = initializeApp(getFirebaseConfig());
  const db = getFirestore(app);
  const batch = writeBatch(db);

  for (let index = 0; index < TICKET_COUNT; index++) {
    const ticket = buildSeedTicket(index);
    const ref = doc(collection(db, "tickets"));

    batch.set(ref, {
      fullName: ticket.fullName,
      email: ticket.email,
      department: ticket.department,
      title: ticket.title,
      description: ticket.description,
      priority: ticket.priority,
      status: ticket.status,
      assignedToId: ticket.assignedToId,
      assignedToName: ticket.assignedToName,
      createdAt: Timestamp.fromDate(ticket.createdAt),
      updatedAt: Timestamp.fromDate(ticket.updatedAt),
      resolvedAt: ticket.resolvedAt
        ? Timestamp.fromDate(ticket.resolvedAt)
        : null,
      closedAt: ticket.closedAt
        ? Timestamp.fromDate(ticket.closedAt)
        : null,
      resolutionTimeMinutes: ticket.resolutionTimeMinutes,
    });
  }

  await batch.commit();

  console.log(`✅ Successfully seeded ${TICKET_COUNT} tickets.`);
  console.log("   Open your admin dashboard — data should appear live.\n");
  process.exit(0);
}

seed().catch((error) => {
  console.error("❌ Seed failed:", error instanceof Error ? error.message : error);
  process.exit(1);
});
