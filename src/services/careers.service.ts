import { OPEN_ROLES } from "../data/company";

export interface PublicJobRole {
  readonly slug: string;
  readonly title: string;
  readonly team: string;
  readonly location: string;
  readonly type: string;
  readonly summary: string;
  readonly compensationRange?: string | null | undefined;
}

interface ManageaseJobPayload {
  readonly slug: string;
  readonly title: string;
  readonly department: string;
  readonly location: string;
  readonly employment_type: string;
  readonly summary: string;
  readonly compensation_range?: string | null;
}

export function getManageaseApiBase(): string {
  const configured = import.meta.env["PUBLIC_MANAGEASE_API_URL"] as string | undefined;
  return (configured?.trim() || "https://api.managease.byfaraaz.com").replace(/\/+$/, "");
}

export function getFallbackRoles(): PublicJobRole[] {
  return OPEN_ROLES.map((r) => ({
    slug: r.id,
    title: r.title,
    team: r.team,
    location: r.location,
    type: r.type,
    summary: r.summary,
  }));
}

export async function fetchPublishedJobs(): Promise<{
  roles: PublicJobRole[];
  source: "live" | "fallback";
}> {
  try {
    const res = await fetch(`${getManageaseApiBase()}/api/v1/public/jobs`, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      return { roles: getFallbackRoles(), source: "fallback" };
    }
    const body = (await res.json()) as { data?: ManageaseJobPayload[] };
    if (!Array.isArray(body.data) || body.data.length === 0) {
      return { roles: getFallbackRoles(), source: "fallback" };
    }
    return {
      roles: body.data.map((item) => ({
        slug: item.slug,
        title: item.title,
        team: item.department,
        location: item.location,
        type: item.employment_type,
        summary: item.summary,
        compensationRange: item.compensation_range,
      })),
      source: "live",
    };
  } catch {
    return { roles: getFallbackRoles(), source: "fallback" };
  }
}

export interface SubmitApplicationInput {
  readonly slug: string;
  readonly candidateName: string;
  readonly candidateEmail: string;
  readonly portfolioUrl?: string;
  readonly linkedinUrl?: string;
  readonly coverNote?: string;
  readonly resumeFile?: File | null;
}

export async function submitJobApplication(
  input: SubmitApplicationInput,
): Promise<{ ok: boolean; error?: string }> {
  const form = new FormData();
  form.set("candidate_name", input.candidateName);
  form.set("candidate_email", input.candidateEmail);
  if (input.portfolioUrl?.trim()) form.set("portfolio_url", input.portfolioUrl.trim());
  if (input.linkedinUrl?.trim()) form.set("linkedin_url", input.linkedinUrl.trim());
  if (input.coverNote?.trim()) form.set("cover_note", input.coverNote.trim());
  if (input.resumeFile) form.set("resume", input.resumeFile);

  try {
    const res = await fetch(
      `${getManageaseApiBase()}/api/v1/public/jobs/${encodeURIComponent(input.slug)}/apply`,
      {
        method: "POST",
        body: form,
      },
    );
    if (res.ok) return { ok: true };
    const errBody = (await res.json().catch(() => ({}))) as {
      error?: string;
      details?: string[];
    };
    return {
      ok: false,
      error: errBody.details?.[0] || errBody.error || "Unable to submit application.",
    };
  } catch {
    return {
      ok: false,
      error: "Could not reach FaySo hiring service. Please email contact@fayso.org.",
    };
  }
}
