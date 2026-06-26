"use client";

import type { ReactNode } from "react";
import { Archive, CheckCircle2 } from "lucide-react";

import { useTicketMutations } from "@/hooks/use-ticket-mutations";
import type { Ticket } from "@/types/ticket";
import { formatDateTime, formatResolutionTime } from "@/utils/format";

import { PriorityBadge, StatusBadge } from "@/components/badges";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

interface TicketDetailDialogProps {
  ticket: Ticket | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function DetailRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[140px_1fr]">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-sm font-medium break-words">{value}</dd>
    </div>
  );
}

export function TicketDetailDialog({
  ticket,
  open,
  onOpenChange,
}: TicketDetailDialogProps) {
  const { isUpdating, resolveTicket, closeTicket } = useTicketMutations();

  if (!ticket) return null;

  const canResolve =
    ticket.status !== "Resolved" && ticket.status !== "Closed";
  const canClose = ticket.status !== "Closed";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>{ticket.title}</DialogTitle>
          <DialogDescription>
            Ticket #{ticket.id.slice(0, 8).toUpperCase()}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-wrap gap-2">
          <PriorityBadge priority={ticket.priority} />
          <StatusBadge status={ticket.status} />
        </div>

        <Separator />

        <dl className="space-y-3">
          <DetailRow label="Full Name" value={ticket.fullName} />
          <DetailRow label="Email" value={ticket.email} />
          <DetailRow label="Department" value={ticket.department} />
          <DetailRow
            label="Assigned To"
            value={ticket.assignedToName ?? "Unassigned"}
          />
          <DetailRow
            label="Created"
            value={formatDateTime(ticket.createdAt)}
          />
          <DetailRow
            label="Updated"
            value={formatDateTime(ticket.updatedAt)}
          />
          <DetailRow
            label="Resolution Time"
            value={formatResolutionTime(ticket.resolutionTimeMinutes)}
          />
          {ticket.resolvedAt ? (
            <DetailRow
              label="Resolved At"
              value={formatDateTime(ticket.resolvedAt)}
            />
          ) : null}
          {ticket.closedAt ? (
            <DetailRow
              label="Closed At"
              value={formatDateTime(ticket.closedAt)}
            />
          ) : null}
        </dl>

        <Separator />

        <div className="space-y-2">
          <h4 className="text-sm font-medium">Description</h4>
          <p className="rounded-lg bg-muted/30 p-3 text-sm leading-relaxed text-muted-foreground">
            {ticket.description}
          </p>
        </div>

        <DialogFooter className="flex-col gap-2 sm:flex-row sm:justify-end">
          <Button
            variant="outline"
            className="gap-2"
            disabled={!canResolve || isUpdating}
            onClick={() => resolveTicket(ticket)}
          >
            <CheckCircle2 className="size-4" />
            Mark Resolved
          </Button>
          <Button
            className="gap-2"
            disabled={!canClose || isUpdating}
            onClick={() => closeTicket(ticket)}
          >
            <Archive className="size-4" />
            Mark Closed
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
