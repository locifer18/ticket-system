import { z } from "zod";

import { TICKET_PRIORITIES } from "@/types/ticket";

export const importRecordSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Full name is required")
    .max(100, "Full name must be at most 100 characters"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Invalid email address")
    .max(255, "Email must be at most 255 characters"),
  department: z
    .string()
    .trim()
    .min(1, "Department is required")
    .max(100, "Department must be at most 100 characters"),
  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .max(150, "Title must be at most 150 characters"),
  description: z
    .string()
    .trim()
    .min(1, "Description is required")
    .max(2000, "Description must be at most 2000 characters"),
  priority: z.enum(TICKET_PRIORITIES, {
    message: "Priority must be Low, Medium, or High",
  }),
});

export type ImportRecordInput = z.infer<typeof importRecordSchema>;
