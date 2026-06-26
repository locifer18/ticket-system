"use client";

import { useState } from "react";
import { Inbox } from "lucide-react";

import { useTicketTable } from "@/features/dashboard/hooks/use-ticket-table";
import { TicketDetailDialog } from "@/features/dashboard/components/ticket-detail-dialog";
import { TicketRowActions } from "@/features/dashboard/components/ticket-row-actions";
import {
  SortableHeader,
  TicketsTableToolbar,
} from "@/features/dashboard/components/tickets-table-toolbar";
import type { Ticket } from "@/types/ticket";
import { formatDate, formatResolutionTime } from "@/utils/format";

import { PriorityBadge, StatusBadge } from "@/components/badges";
import { EmptyState } from "@/components/feedback";
import { GlassCard } from "@/components/cards";
import { TableSkeleton } from "@/components/skeletons";
import { Button } from "@/components/ui/button";
import {
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
interface TicketsTableProps {
  tickets: Ticket[];
  isLoading: boolean;
}

function formatTicketId(id: string): string {
  return `#${id.slice(0, 8).toUpperCase()}`;
}

export function TicketsTable({ tickets, isLoading }: TicketsTableProps) {
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const {
    filters,
    setFilters,
    resetFilters,
    sortField,
    sortDirection,
    toggleSort,
    page,
    setPage,
    totalPages,
    totalCount,
    paginatedTickets,
  } = useTicketTable(tickets);

  function handleView(ticket: Ticket) {
    setSelectedTicket(ticket);
    setDetailOpen(true);
  }

  if (isLoading) {
    return <TableSkeleton rows={8} columns={10} />;
  }

  return (
    <>
      <GlassCard className="overflow-hidden py-0">
        <CardHeader className="border-b border-border/50 px-4 py-4 sm:px-6">
          <CardTitle>All Tickets</CardTitle>
          <CardDescription>
            Search, filter, and manage support tickets in real time.
          </CardDescription>
        </CardHeader>

        <div className="space-y-4 px-4 py-4 sm:px-6">
          <TicketsTableToolbar
            filters={filters}
            onFiltersChange={setFilters}
            onReset={resetFilters}
            totalCount={totalCount}
          />

          {paginatedTickets.length === 0 ? (
            <EmptyState
              icon={Inbox}
              title="No tickets found"
              description={
                tickets.length === 0
                  ? "No tickets have been submitted yet."
                  : "Try adjusting your search or filter criteria."
              }
              action={
                tickets.length > 0 ? (
                  <Button variant="outline" size="sm" onClick={resetFilters}>
                    Clear filters
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <>
              {/* Desktop table */}
              <div className="hidden lg:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>
                        <SortableHeader
                          label="Ticket ID"
                          field="id"
                          sortField={sortField}
                          sortDirection={sortDirection}
                          onSort={toggleSort}
                        />
                      </TableHead>
                      <TableHead>
                        <SortableHeader
                          label="Name"
                          field="fullName"
                          sortField={sortField}
                          sortDirection={sortDirection}
                          onSort={toggleSort}
                        />
                      </TableHead>
                      <TableHead className="hidden xl:table-cell">
                        <SortableHeader
                          label="Email"
                          field="email"
                          sortField={sortField}
                          sortDirection={sortDirection}
                          onSort={toggleSort}
                        />
                      </TableHead>
                      <TableHead>
                        <SortableHeader
                          label="Department"
                          field="department"
                          sortField={sortField}
                          sortDirection={sortDirection}
                          onSort={toggleSort}
                        />
                      </TableHead>
                      <TableHead>
                        <SortableHeader
                          label="Title"
                          field="title"
                          sortField={sortField}
                          sortDirection={sortDirection}
                          onSort={toggleSort}
                        />
                      </TableHead>
                      <TableHead>
                        <SortableHeader
                          label="Priority"
                          field="priority"
                          sortField={sortField}
                          sortDirection={sortDirection}
                          onSort={toggleSort}
                        />
                      </TableHead>
                      <TableHead>
                        <SortableHeader
                          label="Status"
                          field="status"
                          sortField={sortField}
                          sortDirection={sortDirection}
                          onSort={toggleSort}
                        />
                      </TableHead>
                      <TableHead>
                        <SortableHeader
                          label="Assigned To"
                          field="assignedToName"
                          sortField={sortField}
                          sortDirection={sortDirection}
                          onSort={toggleSort}
                        />
                      </TableHead>
                      <TableHead>
                        <SortableHeader
                          label="Created"
                          field="createdAt"
                          sortField={sortField}
                          sortDirection={sortDirection}
                          onSort={toggleSort}
                        />
                      </TableHead>
                      <TableHead>
                        <SortableHeader
                          label="Resolution"
                          field="resolutionTimeMinutes"
                          sortField={sortField}
                          sortDirection={sortDirection}
                          onSort={toggleSort}
                        />
                      </TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedTickets.map((ticket) => (
                      <TableRow key={ticket.id}>
                        <TableCell className="font-mono text-xs">
                          {formatTicketId(ticket.id)}
                        </TableCell>
                        <TableCell className="max-w-[120px] truncate font-medium">
                          {ticket.fullName}
                        </TableCell>
                        <TableCell className="hidden max-w-[160px] truncate xl:table-cell">
                          {ticket.email}
                        </TableCell>
                        <TableCell className="max-w-[120px] truncate">
                          {ticket.department}
                        </TableCell>
                        <TableCell className="max-w-[180px] truncate">
                          {ticket.title}
                        </TableCell>
                        <TableCell>
                          <PriorityBadge priority={ticket.priority} />
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={ticket.status} />
                        </TableCell>
                        <TableCell className="max-w-[120px] truncate text-muted-foreground">
                          {ticket.assignedToName ?? (
                            <span className="italic">Unassigned</span>
                          )}
                        </TableCell>
                        <TableCell>{formatDate(ticket.createdAt)}</TableCell>
                        <TableCell>
                          {formatResolutionTime(ticket.resolutionTimeMinutes)}
                        </TableCell>
                        <TableCell className="text-right">
                          <TicketRowActions
                            ticket={ticket}
                            onView={handleView}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Mobile / tablet cards */}
              <div className="space-y-3 lg:hidden">
                {paginatedTickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="rounded-xl border border-border/50 bg-muted/10 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 space-y-1">
                        <p className="font-mono text-xs text-muted-foreground">
                          {formatTicketId(ticket.id)}
                        </p>
                        <p className="truncate font-medium">{ticket.title}</p>
                        <p className="truncate text-sm text-muted-foreground">
                          {ticket.fullName} · {ticket.department}
                        </p>
                      </div>
                      <TicketRowActions ticket={ticket} onView={handleView} />
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <PriorityBadge priority={ticket.priority} />
                      <StatusBadge status={ticket.status} />
                      <span className="text-xs text-muted-foreground">
                        {ticket.assignedToName ?? "Unassigned"}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(ticket.createdAt)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {totalPages > 1 ? (
                <div className="flex flex-col items-center justify-between gap-3 border-t border-border/50 pt-4 sm:flex-row">
                  <p className="text-sm text-muted-foreground">
                    Page {page} of {totalPages}
                  </p>
                  <Pagination className="mx-0 w-auto justify-end">
                    <PaginationContent>
                      <PaginationItem>
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={page <= 1}
                          onClick={() => setPage(page - 1)}
                        >
                          Previous
                        </Button>
                      </PaginationItem>
                      <PaginationItem>
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={page >= totalPages}
                          onClick={() => setPage(page + 1)}
                        >
                          Next
                        </Button>
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              ) : null}
            </>
          )}
        </div>
      </GlassCard>

      <TicketDetailDialog
        ticket={selectedTicket}
        open={detailOpen}
        onOpenChange={setDetailOpen}
      />
    </>
  );
}
