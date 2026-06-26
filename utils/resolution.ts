/** Minutes between ticket creation and resolution (minimum 0). */
export function calculateResolutionTimeMinutes(
  createdAt: Date,
  resolvedAt: Date,
): number {
  return Math.max(
    0,
    Math.round((resolvedAt.getTime() - createdAt.getTime()) / 60_000),
  );
}
