import type { Profile } from "../payload-types";

type Experience = NonNullable<Profile["experience"]>[number];

const plural = (count: number, unit: string) => `${count} ${unit}${count === 1 ? "" : "s"}`;

/** Whole months from a role's start to now. With only a year, counts from its December. */
function monthsSince({ startDate, startYear }: Experience, now: Date): number | null {
  const start = startDate ? new Date(startDate) : startYear ? new Date(Date.UTC(startYear, 11)) : null;
  if (!start) return null;
  const months = (now.getUTCFullYear() - start.getUTCFullYear()) * 12 + now.getUTCMonth() - start.getUTCMonth();
  return Math.max(0, months);
}

/** "5 years", "5+ years", "nearly 6 years" or "7 months". */
function formatTenure(months: number, monthKnown: boolean): string {
  const years = Math.floor(months / 12);
  const extra = months % 12;
  if (!monthKnown) return years ? `${years}+ years` : "under a year";
  if (!years) return months ? plural(months, "month") : "under a month";
  if (!extra) return plural(years, "year");
  return extra >= 9 ? `nearly ${years + 1} years` : `${years}+ years`;
}

/** Current company and time since the first role there, or null when unknown. */
export function currentTenure(experience: Profile["experience"], now = new Date()) {
  const company = experience?.find((role) => role.current)?.company;
  if (!company) return null;

  const starts = (experience ?? [])
    .filter((role) => role.company === company)
    .map((role) => ({ months: monthsSince(role, now), monthKnown: Boolean(role.startDate) }))
    .filter((start): start is { months: number; monthKnown: boolean } => start.months !== null)
    .sort((a, b) => b.months - a.months);
  if (!starts[0]) return null;

  return { company, years: formatTenure(starts[0].months, starts[0].monthKnown) };
}

export const hasBioPlaceholder = (bio?: string | null) => /\{(years|company)\}/.test(bio ?? "");

/** Replaces {years} and {company} in the bio. */
export function fillBio(profile: Profile, now = new Date()): Profile["bio"] {
  const tenure = currentTenure(profile.experience, now);
  if (!tenure || !profile.bio) return profile.bio;
  return profile.bio.replaceAll("{years}", tenure.years).replaceAll("{company}", tenure.company);
}
