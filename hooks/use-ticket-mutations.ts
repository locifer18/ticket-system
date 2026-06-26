"use client";

import { useCallback, useState } from "react";
import { toast } from "sonner";

import {
  assignTicket,
  markTicketClosed,
  markTicketResolved,
  updateTicketStatus,
} from "@/services/tickets.service";
import type { Ticket, TicketStatus } from "@/types/ticket";

interface UseTicketMutationsResult {
  isUpdating: boolean;
  updateStatus: (ticket: Ticket, status: TicketStatus) => Promise<void>;
  resolveTicket: (ticket: Ticket) => Promise<void>;
  closeTicket: (ticket: Ticket) => Promise<void>;
  assignToEmployee: (ticket: Ticket, employeeId: string | null) => Promise<void>;
}

export function useTicketMutations(): UseTicketMutationsResult {
  const [isUpdating, setIsUpdating] = useState(false);

  const updateStatus = useCallback(
    async (ticket: Ticket, status: TicketStatus) => {
      setIsUpdating(true);

      try {
        if (status === "Resolved") {
          await markTicketResolved(ticket.id, ticket.createdAt);
          toast.success("Ticket marked as resolved");
          return;
        }

        if (status === "Closed") {
          await markTicketClosed(ticket.id);
          toast.success("Ticket marked as closed");
          return;
        }

        await updateTicketStatus(ticket.id, status);
        toast.success(`Status updated to ${status}`);
      } catch (mutationError) {
        const message =
          mutationError instanceof Error
            ? mutationError.message
            : "Failed to update ticket.";

        toast.error("Update failed", { description: message });
        throw mutationError;
      } finally {
        setIsUpdating(false);
      }
    },
    [],
  );

  const resolveTicket = useCallback(
    async (ticket: Ticket) => {
      await updateStatus(ticket, "Resolved");
    },
    [updateStatus],
  );

  const closeTicket = useCallback(
    async (ticket: Ticket) => {
      await updateStatus(ticket, "Closed");
    },
    [updateStatus],
  );

  const assignToEmployee = useCallback(
    async (ticket: Ticket, employeeId: string | null) => {
      setIsUpdating(true);

      try {
        await assignTicket(ticket.id, employeeId);
        toast.success(
          employeeId ? "Ticket assigned to employee" : "Ticket unassigned",
        );
      } catch (mutationError) {
        const message =
          mutationError instanceof Error
            ? mutationError.message
            : "Failed to assign ticket.";

        toast.error("Assignment failed", { description: message });
        throw mutationError;
      } finally {
        setIsUpdating(false);
      }
    },
    [],
  );

  return {
    isUpdating,
    updateStatus,
    resolveTicket,
    closeTicket,
    assignToEmployee,
  };
}
