"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { DEPARTMENTS } from "@/constants/departments";
import { EMPLOYEES } from "@/constants/employees";
import { isFirebaseConfigured } from "@/firebase/env";
import { PrioritySelector } from "@/features/tickets/components/priority-selector";
import {
  adminTicketSchema,
  type AdminTicketFormValues,
} from "@/features/tickets/schemas/admin-ticket.schema";
import { createTicket } from "@/services/tickets.service";

const defaultValues: AdminTicketFormValues = {
  fullName: "",
  email: "",
  department: "Engineering",
  title: "",
  description: "",
  priority: "Medium",
  assignedToId: "unassigned",
};

export function AdminTicketForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<AdminTicketFormValues>({
    resolver: zodResolver(adminTicketSchema),
    defaultValues,
    mode: "onBlur",
  });

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = form;

  async function onSubmit(values: AdminTicketFormValues) {
    if (!isFirebaseConfigured()) {
      toast.error("Firebase is not configured");
      return;
    }

    setIsSubmitting(true);

    try {
      const ticketId = await createTicket({
        fullName: values.fullName,
        email: values.email,
        department: values.department,
        title: values.title,
        description: values.description,
        priority: values.priority,
        assignedToId:
          values.assignedToId && values.assignedToId !== "unassigned"
            ? values.assignedToId
            : null,
      });

      toast.success("Ticket raised successfully", {
        description: `Ticket #${ticketId.slice(0, 8).toUpperCase()} created.`,
      });

      reset(defaultValues);
      router.push("/admin");
    } catch (error) {
      toast.error("Failed to raise ticket", {
        description: error instanceof Error ? error.message : "Try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UserPlus className="size-4 text-primary" />
          Raise Ticket (Admin)
        </CardTitle>
        <CardDescription>
          Create a ticket and optionally assign it to an employee immediately.
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <CardContent>
          <FieldGroup>
            <Field data-invalid={!!errors.fullName}>
              <FieldLabel htmlFor="admin-fullName">Requester Name</FieldLabel>
              <Input
                id="admin-fullName"
                placeholder="Employee or requester name"
                disabled={isSubmitting}
                {...register("fullName")}
              />
              <FieldError errors={[errors.fullName]} />
            </Field>

            <Field data-invalid={!!errors.email}>
              <FieldLabel htmlFor="admin-email">Requester Email</FieldLabel>
              <Input
                id="admin-email"
                type="email"
                placeholder="requester@company.com"
                disabled={isSubmitting}
                {...register("email")}
              />
              <FieldError errors={[errors.email]} />
            </Field>

            <Field data-invalid={!!errors.department}>
              <FieldLabel htmlFor="admin-department">Department</FieldLabel>
              <Controller
                name="department"
                control={control}
                render={({ field }) => (
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger id="admin-department" className="w-full">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {DEPARTMENTS.map((department) => (
                        <SelectItem key={department} value={department}>
                          {department}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              <FieldError errors={[errors.department]} />
            </Field>

            <Field data-invalid={!!errors.assignedToId}>
              <FieldLabel htmlFor="admin-assignee">Assign To</FieldLabel>
              <Controller
                name="assignedToId"
                control={control}
                render={({ field }) => (
                  <Select
                    value={field.value ?? "unassigned"}
                    onValueChange={field.onChange}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger id="admin-assignee" className="w-full">
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unassigned">Unassigned</SelectItem>
                      {EMPLOYEES.map((employee) => (
                        <SelectItem key={employee.id} value={employee.id}>
                          {employee.name} · {employee.department}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              <FieldDescription>
                Assigned tickets start as In Progress automatically.
              </FieldDescription>
              <FieldError errors={[errors.assignedToId]} />
            </Field>

            <Field data-invalid={!!errors.title}>
              <FieldLabel htmlFor="admin-title">Ticket Title</FieldLabel>
              <Input
                id="admin-title"
                placeholder="Brief summary"
                disabled={isSubmitting}
                {...register("title")}
              />
              <FieldError errors={[errors.title]} />
            </Field>

            <Field data-invalid={!!errors.description}>
              <FieldLabel htmlFor="admin-description">Description</FieldLabel>
              <Textarea
                id="admin-description"
                rows={5}
                placeholder="Describe the issue..."
                disabled={isSubmitting}
                {...register("description")}
              />
              <FieldError errors={[errors.description]} />
            </Field>

            <Field data-invalid={!!errors.priority}>
              <FieldLabel>Priority</FieldLabel>
              <Controller
                name="priority"
                control={control}
                render={({ field }) => (
                  <PrioritySelector
                    value={field.value}
                    onChange={field.onChange}
                    disabled={isSubmitting}
                  />
                )}
              />
              <FieldError errors={[errors.priority]} />
            </Field>
          </FieldGroup>
        </CardContent>

        <CardFooter className="border-t border-border/50 bg-muted/20">
          <Button type="submit" size="lg" disabled={isSubmitting} className="gap-2">
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin" />
                Creating...
              </>
            ) : (
              <>
                <Send />
                Raise Ticket
              </>
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
