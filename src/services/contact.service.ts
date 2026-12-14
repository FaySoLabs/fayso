import { COMPANY_CONTACT } from "../data/company";

export interface InquiryPayload {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export function buildInquiryMailto(payload: InquiryPayload): string {
  const subject = `[${payload.topic}] from ${payload.name || "Website Visitor"}`;
  const body = `${payload.message}\n\nReply to: ${payload.email || "N/A"}`;
  return `mailto:${COMPANY_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildRoleApplicationMailto(roleTitle: string): string {
  return `mailto:${COMPANY_CONTACT.email}?subject=${encodeURIComponent(`Application: ${roleTitle}`)}`;
}
