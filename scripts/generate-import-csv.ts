/**
 * Generates a CSV file for testing bulk import.
 *
 * Usage:
 *   npm run generate:import-csv
 *   npm run generate:import-csv -- 500
 *   npm run generate:import-csv -- 1000
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

import { DEPARTMENTS } from "../constants/departments";
import { TICKET_PRIORITIES } from "../types/ticket";

const DEFAULT_COUNT = 1000;
const count = Number(process.argv[2]) || DEFAULT_COUNT;

const FIRST_NAMES = [
  "Sarah",
  "Marcus",
  "Priya",
  "James",
  "Elena",
  "David",
  "Aisha",
  "Tom",
  "Nina",
  "Chris",
  "Ravi",
  "Maya",
  "Oliver",
  "Sofia",
  "Liam",
];

const LAST_NAMES = [
  "Chen",
  "Johnson",
  "Sharma",
  "OBrien",
  "Rodriguez",
  "Kim",
  "Patel",
  "Wilson",
  "Kowalski",
  "Taylor",
  "Gupta",
  "Nguyen",
  "Brown",
  "Martinez",
  "Lee",
];

const TITLES = [
  "Cannot access VPN from remote office",
  "Payroll portal showing incorrect deductions",
  "Marketing site hero image not loading",
  "API rate limits blocking integration tests",
  "New hire laptop provisioning delayed",
  "Invoice export fails for quarterly reports",
  "CRM sync dropping lead records overnight",
  "Design system button contrast issue",
  "Slack notifications not reaching support channel",
  "SSO login loop on staging environment",
  "Printer driver incompatible with latest OS",
  "Contract template missing legal clause",
  "Dashboard charts showing stale data",
  "Email delivery delays for password reset",
  "Mobile app crashes on ticket submission",
];

const DESCRIPTIONS = [
  "User reports the issue started after the latest deployment. Needs urgent triage.",
  "Multiple team members affected. Please investigate root cause and provide ETA.",
  "Issue is reproducible in Chrome and Safari. Screenshots attached in follow-up.",
  "Blocking daily workflow. Temporary workaround not available.",
  "Requesting assistance from IT support to restore normal operations.",
  "Customer-facing impact observed. Priority should be reviewed accordingly.",
  "Logs indicate a timeout when connecting to the upstream service.",
  "Feature worked last week; regression suspected after config change.",
  "Need help validating whether this is environment-specific or global.",
  "Please assign to the appropriate team and update status when in progress.",
];

function escapeCsv(value: string): string {
  if (/[",\n\r]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

function buildRow(
  fullName: string,
  email: string,
  department: string,
  title: string,
  description: string,
  priority: string,
): string {
  return [
    escapeCsv(fullName),
    escapeCsv(email),
    escapeCsv(department),
    escapeCsv(title),
    escapeCsv(description),
    escapeCsv(priority),
  ].join(",");
}

function generateRecords(total: number): string[] {
  const rows: string[] = [
    "fullName,email,department,title,description,priority",
  ];

  for (let index = 0; index < total; index++) {
    const rowNumber = index + 1;
    const firstName = FIRST_NAMES[index % FIRST_NAMES.length];
    const lastName = LAST_NAMES[Math.floor(index / FIRST_NAMES.length) % LAST_NAMES.length];
    const fullName = `${firstName} ${lastName}`;
    const department = DEPARTMENTS[index % DEPARTMENTS.length];
    const title = `${TITLES[index % TITLES.length]} (#${rowNumber})`;
    const description = DESCRIPTIONS[index % DESCRIPTIONS.length];
    const priority = TICKET_PRIORITIES[index % TICKET_PRIORITIES.length];

    // Sprinkle a few invalid rows so you can demo failed-record handling in interviews.
    if (rowNumber === 50) {
      rows.push(
        buildRow(fullName, "not-a-valid-email", department, title, description, priority),
      );
      continue;
    }

    if (rowNumber === 150) {
      rows.push(buildRow(fullName, `${firstName.toLowerCase()}@acme.com`, department, "", description, priority));
      continue;
    }

    if (rowNumber === 275) {
      rows.push(
        buildRow(fullName, `${firstName.toLowerCase()}.${lastName.toLowerCase()}@acme.com`, department, title, description, "Critical"),
      );
      continue;
    }

    if (rowNumber === 400) {
      rows.push(buildRow("", `${firstName.toLowerCase()}@acme.com`, department, title, description, priority));
      continue;
    }

    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${rowNumber}@acme.com`;
    rows.push(buildRow(fullName, email, department, title, description, priority));
  }

  return rows;
}

const outputDir = resolve(process.cwd(), "fixtures");
mkdirSync(outputDir, { recursive: true });

const outputPath = resolve(outputDir, `bulk-import-${count}.csv`);
const content = generateRecords(count).join("\n");

writeFileSync(outputPath, content, "utf8");

console.log(`Generated ${count} records (+ header row)`);
console.log(`File: ${outputPath}`);
console.log("");
console.log("Note: rows 50, 150, 275, and 400 are intentionally invalid for testing failures.");
