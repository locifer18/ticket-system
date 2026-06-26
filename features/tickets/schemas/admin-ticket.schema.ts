import { z } from "zod";

import { DEPARTMENTS } from "@/constants/departments";
import { EMPLOYEES } from "@/constants/employees";
import { TICKET_PRIORITIES } from "@/types/ticket";

const employeeIds = EMPLOYEES.map((employee) => employee.id) as [
  string,
  ...string[],
];

export const adminTicketSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name must be at most 100 characters"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(255, "Email must be at most 255 characters"),
  department: z.enum(DEPARTMENTS, {
    message: "Please select a department",
  }),
  title: z
    .string()
    .trim()
    .min(5, "Title must be at least 5 characters")
    .max(150, "Title must be at most 150 characters"),
  description: z
    .string()
    .trim()
    .min(20, "Description must be at least 20 characters")
    .max(2000, "Description must be at most 2000 characters"),
  priority: z.enum(TICKET_PRIORITIES, {
    message: "Please select a priority",
  }),
  assignedToId: z.enum(["unassigned", ...employeeIds]),
});

export type AdminTicketFormValues = z.infer<typeof adminTicketSchema>;
