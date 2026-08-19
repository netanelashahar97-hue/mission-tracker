/** Shared, provider-agnostic helpers used across the app. */

export function today(): string {
  return new Date().toISOString().slice(0, 10);
}

export function daysInMonth(date = new Date()): number {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
}
