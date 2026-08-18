/**
 * HTML sanitization utility for user-supplied input injected into HTML email templates.
 *
 * Prevents XSS / HTML injection attacks when user-controlled strings are interpolated
 * into the Resend email HTML body in email-action.ts.
 */
export function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Validates that an email address looks structurally correct.
 * Not exhaustive, but catches most garbage / injection attempts.
 */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Validates a phone number is digits, spaces, dashes, parens, and plus signs only.
 * Max 20 chars. Blocks injection payloads in phone fields.
 */
export function isValidPhone(phone: string): boolean {
  return /^[+\d\s\-()]{6,20}$/.test(phone);
}

/**
 * Enforces a max length on any user string field to prevent payload abuse.
 * Returns the string truncated to `max` characters.
 */
export function clampString(val: string, max: number): string {
  return val.length > max ? val.slice(0, max) : val;
}
