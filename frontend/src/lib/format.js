import { format, formatDistanceToNow, isValid } from "date-fns";

// Indian Currency Formatting
export function currency(value = 0, { compact = false } = {}) {
  const n = Number(value) || 0;

  const formatted = new Intl.NumberFormat("en-IN", {
    notation: compact ? "compact" : "standard",
    maximumFractionDigits: compact ? 1 : 0,
  }).format(n);

  return `Rs. ${formatted}`;
}

// Indian Date Format
export function shortDate(value) {
  const d = new Date(value);
  return isValid(d) ? format(d, "dd/MM/yyyy") : "—";
}

// Indian Standard Time
export function timeOf(value) {
  const d = new Date(value);

  return isValid(d)
    ? d.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "Asia/Kolkata",
    })
    : "";
}

// Relative Time
export function relative(value) {
  const d = new Date(value);

  return isValid(d)
    ? formatDistanceToNow(d, { addSuffix: true })
    : "";
}

// Date Input Format
export function dateInputValue(value) {
  const d = new Date(value);

  return isValid(d)
    ? format(d, "yyyy-MM-dd")
    : "";
}