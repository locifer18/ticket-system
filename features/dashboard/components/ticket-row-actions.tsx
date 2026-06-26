"use client";

import {
  Archive,
  CheckCircle2,
  Eye,
  MoreHorizontal,
  RefreshCw,
  UserPlus,
} from "lucide-react";

import { EMPLOYEES } from "@/constants/employees";
import { useTicketMutations } from "@/hooks/use-ticket-mutations";
import { TICKET_STATUSES } from "@/types/ticket";
import type { Ticket, TicketStatus } from "@/types/ticket";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface TicketRowActionsProps {
  ticket: Ticket;
  onView: (ticket: Ticket) => void;
}

export function TicketRowActions({ ticket, onView }: TicketRowActionsProps) {
  const {
    isUpdating,
    updateStatus,
    resolveTicket,
    closeTicket,
    assignToEmployee,
  } = useTicketMutations();

  async function handleStatusChange(status: TicketStatus) {
    await updateStatus(ticket, status);
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" size="icon-sm" disabled={isUpdating}>
            <MoreHorizontal className="size-4" />
            <span className="sr-only">Open actions menu</span>
          </Button>
        }
      />
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuItem onClick={() => onView(ticket)}>
            <Eye />
            View Details
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <UserPlus />
              Assign To
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuGroup>
                <DropdownMenuItem
                  disabled={isUpdating || !ticket.assignedToId}
                  onClick={() => assignToEmployee(ticket, null)}
                >
                  Unassigned
                </DropdownMenuItem>
                {EMPLOYEES.map((employee) => (
                  <DropdownMenuItem
                    key={employee.id}
                    disabled={
                      isUpdating || ticket.assignedToId === employee.id
                    }
                    onClick={() => assignToEmployee(ticket, employee.id)}
                  >
                    {employee.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
            </DropdownMenuSubContent>
          </DropdownMenuSub>

          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <RefreshCw />
              Update Status
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuGroup>
                {TICKET_STATUSES.map((status) => (
                  <DropdownMenuItem
                    key={status}
                    disabled={ticket.status === status || isUpdating}
                    onClick={() => handleStatusChange(status)}
                  >
                    {status}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem
            disabled={
              ticket.status === "Resolved" ||
              ticket.status === "Closed" ||
              isUpdating
            }
            onClick={() => resolveTicket(ticket)}
          >
            <CheckCircle2 />
            Mark as Resolved
          </DropdownMenuItem>

          <DropdownMenuItem
            disabled={ticket.status === "Closed" || isUpdating}
            onClick={() => closeTicket(ticket)}
          >
            <Archive />
            Mark as Closed
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
