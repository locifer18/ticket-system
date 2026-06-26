"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Loader2, Send } from "lucide-react";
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
import { isFirebaseConfigured } from "@/firebase/env";
import { AttachmentPlaceholder } from "@/features/tickets/components/attachment-placeholder";
import { PrioritySelector } from "@/features/tickets/components/priority-selector";
import {
  submitTicketSchema,
  type SubmitTicketFormValues,
} from "@/features/tickets/schemas/submit-ticket.schema";
import { createTicket } from "@/services/tickets.service";

const defaultValues: SubmitTicketFormValues = {
  fullName: "",
  email: "",
  department: "Engineering",
  title: "",
  description: "",
  priority: "Medium",
};

const fieldVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: index * 0.05, duration: 0.35, ease: "easeOut" as const },
  }),
};

export function TicketSubmissionForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<SubmitTicketFormValues>({
    resolver: zodResolver(submitTicketSchema),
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

  async function onSubmit(values: SubmitTicketFormValues) {
    if (!isFirebaseConfigured()) {
      toast.error("Firebase is not configured", {
        description: "Add your credentials to .env.local and restart the dev server.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const ticketId = await createTicket(values);

      toast.success("Ticket submitted successfully", {
        description: `Your ticket #${ticketId.slice(0, 8).toUpperCase()} has been created.`,
      });

      reset(defaultValues);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";

      toast.error("Failed to submit ticket", {
        description: message,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" as const }}
    >
      <Card className="glass-card overflow-hidden">
        <CardHeader>
          <CardTitle>Submit a Support Ticket</CardTitle>
          <CardDescription>
            Fill in the details below and our team will get back to you as soon
            as possible.
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <CardContent>
            <FieldGroup>
              <motion.div
                custom={0}
                initial="hidden"
                animate="visible"
                variants={fieldVariants}
              >
                <Field data-invalid={!!errors.fullName}>
                  <FieldLabel htmlFor="fullName">Full Name</FieldLabel>
                  <Input
                    id="fullName"
                    placeholder="Jane Doe"
                    aria-invalid={!!errors.fullName}
                    disabled={isSubmitting}
                    {...register("fullName")}
                  />
                  <FieldError errors={[errors.fullName]} />
                </Field>
              </motion.div>

              <motion.div
                custom={1}
                initial="hidden"
                animate="visible"
                variants={fieldVariants}
              >
                <Field data-invalid={!!errors.email}>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    id="email"
                    type="email"
                    placeholder="jane@company.com"
                    aria-invalid={!!errors.email}
                    disabled={isSubmitting}
                    {...register("email")}
                  />
                  <FieldError errors={[errors.email]} />
                </Field>
              </motion.div>

              <motion.div
                custom={2}
                initial="hidden"
                animate="visible"
                variants={fieldVariants}
              >
                <Field data-invalid={!!errors.department}>
                  <FieldLabel htmlFor="department">Department</FieldLabel>
                  <Controller
                    name="department"
                    control={control}
                    render={({ field }) => (
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                        disabled={isSubmitting}
                      >
                        <SelectTrigger
                          id="department"
                          className="w-full"
                          aria-invalid={!!errors.department}
                        >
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
              </motion.div>

              <motion.div
                custom={3}
                initial="hidden"
                animate="visible"
                variants={fieldVariants}
              >
                <Field data-invalid={!!errors.title}>
                  <FieldLabel htmlFor="title">Ticket Title</FieldLabel>
                  <Input
                    id="title"
                    placeholder="Brief summary of your issue"
                    aria-invalid={!!errors.title}
                    disabled={isSubmitting}
                    {...register("title")}
                  />
                  <FieldError errors={[errors.title]} />
                </Field>
              </motion.div>

              <motion.div
                custom={4}
                initial="hidden"
                animate="visible"
                variants={fieldVariants}
              >
                <Field data-invalid={!!errors.description}>
                  <FieldLabel htmlFor="description">Ticket Description</FieldLabel>
                  <Textarea
                    id="description"
                    placeholder="Describe your issue in detail — include steps to reproduce, expected behavior, and any relevant context."
                    rows={5}
                    aria-invalid={!!errors.description}
                    disabled={isSubmitting}
                    {...register("description")}
                  />
                  <FieldDescription>
                    Minimum 20 characters. Be as specific as possible.
                  </FieldDescription>
                  <FieldError errors={[errors.description]} />
                </Field>
              </motion.div>

              <motion.div
                custom={5}
                initial="hidden"
                animate="visible"
                variants={fieldVariants}
              >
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
              </motion.div>

              <motion.div
                custom={6}
                initial="hidden"
                animate="visible"
                variants={fieldVariants}
              >
                {/* <AttachmentPlaceholder /> */}
              </motion.div>
            </FieldGroup>
          </CardContent>

          <CardFooter className="border-t border-border/50 bg-muted/20">
            <Button
              type="submit"
              size="lg"
              className="w-full sm:w-auto"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send />
                  Submit Ticket
                </>
              )}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </motion.div>
  );
}
