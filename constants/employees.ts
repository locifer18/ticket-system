export const EMPLOYEES = [
  {
    id: "emp-001",
    name: "Alex Morgan",
    email: "alex.morgan@company.com",
    department: "Engineering",
  },
  {
    id: "emp-002",
    name: "Jordan Lee",
    email: "jordan.lee@company.com",
    department: "Product",
  },
  {
    id: "emp-003",
    name: "Sam Rivera",
    email: "sam.rivera@company.com",
    department: "Design",
  },
  {
    id: "emp-004",
    name: "Taylor Brooks",
    email: "taylor.brooks@company.com",
    department: "Customer Support",
  },
  {
    id: "emp-005",
    name: "Casey Nguyen",
    email: "casey.nguyen@company.com",
    department: "IT Operations",
  },
  {
    id: "emp-006",
    name: "Morgan Patel",
    email: "morgan.patel@company.com",
    department: "Human Resources",
  },
  {
    id: "emp-007",
    name: "Riley Chen",
    email: "riley.chen@company.com",
    department: "Finance",
  },
  {
    id: "emp-008",
    name: "Jamie Wilson",
    email: "jamie.wilson@company.com",
    department: "Marketing",
  },
] as const;

export type Employee = (typeof EMPLOYEES)[number];

export function getEmployeeById(id: string): Employee | undefined {
  return EMPLOYEES.find((employee) => employee.id === id);
}

export function getEmployeeName(id: string | null): string {
  if (!id) return "Unassigned";
  return getEmployeeById(id)?.name ?? "Unknown";
}
