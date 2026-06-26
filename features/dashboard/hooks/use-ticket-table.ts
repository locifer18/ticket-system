import { useEffect, useMemo, useState } from "react";

import type { Ticket, TicketPriority, TicketStatus } from "@/types/ticket";

export const TICKET_PAGE_SIZE = 10;

export type TicketSortField =
  | "id"
  | "fullName"
  | "email"
  | "department"
  | "title"
  | "priority"
  | "status"
  | "assignedToName"
  | "createdAt"
  | "resolutionTimeMinutes";

export type SortDirection = "asc" | "desc";

export interface TicketTableFilters {
  search: string;
  status: TicketStatus | "all";
  priority: TicketPriority | "all";
  department: string;
  assignee: string;
}

const PRIORITY_ORDER: Record<TicketPriority, number> = {
  Low: 1,
  Medium: 2,
  High: 3,
};

const STATUS_ORDER: Record<TicketStatus, number> = {
  Open: 1,
  "In Progress": 2,
  Resolved: 3,
  Closed: 4,
};

const DEFAULT_FILTERS: TicketTableFilters = {
  search: "",
  status: "all",
  priority: "all",
  department: "all",
  assignee: "all",
};

function matchesSearch(ticket: Ticket, query: string): boolean {
  const haystack = [
    ticket.id,
    ticket.fullName,
    ticket.email,
    ticket.department,
    ticket.title,
    ticket.description,
    ticket.assignedToName ?? "Unassigned",
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(query.toLowerCase());
}

function compareTickets(
  left: Ticket,
  right: Ticket,
  field: TicketSortField,
): number {
  switch (field) {
    case "priority":
      return PRIORITY_ORDER[left.priority] - PRIORITY_ORDER[right.priority];
    case "status":
      return STATUS_ORDER[left.status] - STATUS_ORDER[right.status];
    case "createdAt":
      return left.createdAt.getTime() - right.createdAt.getTime();
    case "resolutionTimeMinutes":
      return (
        (left.resolutionTimeMinutes ?? -1) -
        (right.resolutionTimeMinutes ?? -1)
      );
    case "assignedToName":
      return (left.assignedToName ?? "Unassigned").localeCompare(
        right.assignedToName ?? "Unassigned",
      );
    default:
      return String(left[field]).localeCompare(String(right[field]));
  }
}

export function useTicketTable(tickets: Ticket[]) {
  const [filters, setFilters] = useState<TicketTableFilters>(DEFAULT_FILTERS);
  const [sortField, setSortField] = useState<TicketSortField>("createdAt");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  const [page, setPage] = useState(1);

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      if (filters.search && !matchesSearch(ticket, filters.search)) {
        return false;
      }

      if (filters.status !== "all" && ticket.status !== filters.status) {
        return false;
      }

      if (filters.priority !== "all" && ticket.priority !== filters.priority) {
        return false;
      }

      if (
        filters.department !== "all" &&
        ticket.department !== filters.department
      ) {
        return false;
      }

      if (filters.assignee === "unassigned" && ticket.assignedToId) {
        return false;
      }

      if (
        filters.assignee !== "all" &&
        filters.assignee !== "unassigned" &&
        ticket.assignedToId !== filters.assignee
      ) {
        return false;
      }

      return true;
    });
  }, [tickets, filters]);

  const sortedTickets = useMemo(() => {
    const sorted = [...filteredTickets].sort((left, right) =>
      compareTickets(left, right, sortField),
    );

    return sortDirection === "asc" ? sorted : sorted.reverse();
  }, [filteredTickets, sortField, sortDirection]);

  const totalPages = Math.max(
    1,
    Math.ceil(sortedTickets.length / TICKET_PAGE_SIZE),
  );

  const paginatedTickets = useMemo(() => {
    const start = (page - 1) * TICKET_PAGE_SIZE;
    return sortedTickets.slice(start, start + TICKET_PAGE_SIZE);
  }, [sortedTickets, page]);

  useEffect(() => {
    setPage(1);
  }, [filters, sortField, sortDirection]);

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  function toggleSort(field: TicketSortField) {
    if (sortField === field) {
      setSortDirection((current) => (current === "asc" ? "desc" : "asc"));
      return;
    }

    setSortField(field);
    setSortDirection("asc");
  }

  function resetFilters() {
    setFilters(DEFAULT_FILTERS);
  }

  return {
    filters,
    setFilters,
    resetFilters,
    sortField,
    sortDirection,
    toggleSort,
    page,
    setPage,
    totalPages,
    totalCount: sortedTickets.length,
    paginatedTickets,
    filteredTickets: sortedTickets,
  };
}
