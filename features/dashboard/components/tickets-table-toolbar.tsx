"use client";

import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";

import { DEPARTMENTS } from "@/constants/departments";
import { EMPLOYEES } from "@/constants/employees";
import { TICKET_PRIORITIES, TICKET_STATUSES } from "@/types/ticket";
import type { TicketTableFilters } from "@/features/dashboard/hooks/use-ticket-table";
import type { SortDirection, TicketSortField } from "@/features/dashboard/hooks/use-ticket-table";

import { FilterSelect, SearchInput } from "@/components/filters";
import { Button } from "@/components/ui/button";

interface TicketsTableToolbarProps {
  filters: TicketTableFilters;
  onFiltersChange: (filters: TicketTableFilters) => void;
  onReset: () => void;
  totalCount: number;
}

export function TicketsTableToolbar({
  filters,
  onFiltersChange,
  onReset,
  totalCount,
}: TicketsTableToolbarProps) {
  const hasActiveFilters =
    filters.search !== "" ||
    filters.status !== "all" ||
    filters.priority !== "all" ||
    filters.department !== "all" ||
    filters.assignee !== "all";

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <SearchInput
          value={filters.search}
          onChange={(search) => onFiltersChange({ ...filters, search })}
          placeholder="Search tickets, names, emails..."
          className="w-full lg:max-w-sm"
        />
        <p className="text-sm text-muted-foreground">
          Showing <span className="font-medium text-foreground">{totalCount}</span>{" "}
          ticket{totalCount === 1 ? "" : "s"}
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
        <FilterSelect
          label="Status"
          value={filters.status}
          onChange={(status) =>
            onFiltersChange({
              ...filters,
              status: status as TicketTableFilters["status"],
            })
          }
          options={TICKET_STATUSES.map((status) => ({
            label: status,
            value: status,
          }))}
        />
        <FilterSelect
          label="Priority"
          value={filters.priority}
          onChange={(priority) =>
            onFiltersChange({
              ...filters,
              priority: priority as TicketTableFilters["priority"],
            })
          }
          options={TICKET_PRIORITIES.map((priority) => ({
            label: priority,
            value: priority,
          }))}
        />
        <FilterSelect
          label="Department"
          value={filters.department}
          onChange={(department) =>
            onFiltersChange({ ...filters, department })
          }
          options={DEPARTMENTS.map((department) => ({
            label: department,
            value: department,
          }))}
        />
        <FilterSelect
          label="Assignee"
          value={filters.assignee}
          onChange={(assignee) =>
            onFiltersChange({ ...filters, assignee })
          }
          placeholder="All assignees"
          options={[
            { label: "Unassigned", value: "unassigned" },
            ...EMPLOYEES.map((employee) => ({
              label: employee.name,
              value: employee.id,
            })),
          ]}
        />
        {hasActiveFilters ? (
          <Button variant="ghost" size="sm" onClick={onReset}>
            Clear filters
          </Button>
        ) : null}
      </div>
    </div>
  );
}

interface SortableHeaderProps {
  label: string;
  field: TicketSortField;
  sortField: TicketSortField;
  sortDirection: SortDirection;
  onSort: (field: TicketSortField) => void;
  className?: string;
}

export function SortableHeader({
  label,
  field,
  sortField,
  sortDirection,
  onSort,
  className,
}: SortableHeaderProps) {
  const isActive = sortField === field;
  const Icon = isActive
    ? sortDirection === "asc"
      ? ArrowUp
      : ArrowDown
    : ArrowUpDown;

  return (
    <button
      type="button"
      onClick={() => onSort(field)}
      className={`inline-flex items-center gap-1 hover:text-foreground ${className ?? ""}`}
    >
      {label}
      <Icon className="size-3.5 text-muted-foreground" />
    </button>
  );
}
