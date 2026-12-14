export interface TeamMember {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly bio: string;
  readonly email: string;
  readonly linkedinHandle?: string;
  readonly xHandle?: string;
  readonly githubHandle?: string;
  readonly avatarUrl?: string;
}

export function resolveTeamAvatarCandidates(member: TeamMember): string[] {
  const candidates: string[] = [];
  if (member.avatarUrl?.trim()) {
    candidates.push(member.avatarUrl.trim());
  }
  if (member.linkedinHandle?.trim()) {
    candidates.push(
      `https://unavatar.io/linkedin/${encodeURIComponent(member.linkedinHandle.trim())}`,
    );
  }
  if (member.githubHandle?.trim()) {
    candidates.push(
      `https://github.com/${encodeURIComponent(member.githubHandle.trim())}.png?size=256`,
    );
  }
  return candidates;
}

export function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
