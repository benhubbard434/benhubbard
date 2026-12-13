/**
 * Shared by the contact form and its API route, so the topics offered and
 * the limits checked can't drift apart.
 */

export const CONTACT_TOPICS = ["Speaking", "Collaboration", "AI Consultancy", "Working Together"] as const;

export const CONTACT_LIMITS = {
  name: 200,
  email: 254,
  message: 5000,
} as const;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** For putting what someone typed into the HTML of an email. */
export const escapeHtml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
