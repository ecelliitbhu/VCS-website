/**
 * SUBMISSION LINKS for the assignment boxes inside lessons.
 *
 * Add the form/upload URL for each assignment here. Anything left empty shows a
 * disabled "Submission link coming soon" button.
 *
 * An entry can optionally define an availability window using ISO timestamps
 * with an offset. Outside that window the submit button is replaced with a
 * status message instead of the link.
 *
 * Keys are `m<module>-<which>`:
 *   m1-module         Module 1, the module assignment
 *   m1-module-advanced Module 1 advanced module assignment
 *   m2-module         Module 2 assignment            (Day 5)
 *   m3-module         Module 3 assignment briefing   (Day 9)
 *   m4-module         Module 4 Demo Day Analyst Pack (Day 11)
 */
export interface AssignmentLink {
  url: string;
  /** Earliest moment the link is available (inclusive). ISO string with offset. */
  openAt?: string;
  /** Latest moment the link is available (exclusive). ISO string with offset. */
  closeAt?: string;
}

const MODULE1_FORM_URL = "https://forms.gle/EqDTKFmgumZ3kEPZA";
const MODULE2_FORM_URL =
  "https://docs.google.com/forms/d/1_f2gn9dxe-ZvOFhO4r8RMiyncrNpC35FIzBmhODzifQ/edit";

export const ASSIGNMENT_LINKS: Record<string, AssignmentLink> = {
  "m1-module": {
    url: MODULE1_FORM_URL,
    openAt: "2026-12-07T14:00:00+05:30",
    closeAt: "2026-12-08T18:00:00+05:30",
  },
  "m1-module-advanced": {
    url: MODULE1_FORM_URL,
    openAt: "2026-12-07T14:00:00+05:30",
    closeAt: "2026-12-08T18:00:00+05:30",
  },
  "m2-module": {
    url: MODULE2_FORM_URL,
  },
};

const IST_TIME_ZONE = "Asia/Kolkata";

const formatWindowMoment = (iso: string) => {
  const time = Date.parse(iso);
  if (Number.isNaN(time)) return null;

  const parts = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: IST_TIME_ZONE,
  }).formatToParts(new Date(time));

  const lookup = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  const period = lookup("dayPeriod").toUpperCase();

  return `${lookup("day")} ${lookup("month")}, ${lookup("hour")}:${lookup(
    "minute"
  )} ${period} IST`;
};

const pending = (label: string) =>
  `<span class="lesson-assignment__submit lesson-assignment__submit--pending">${label}</span>`;

const renderSubmit = (
  link: AssignmentLink | undefined,
  now: number,
  isAdmin: boolean
) => {
  if (!link || !link.url) {
    return pending("Submission link coming soon");
  }

  if (isAdmin) {
    return `<a class="lesson-assignment__submit" href="${link.url}" target="_blank" rel="noopener noreferrer">Submit assignment &rarr;</a>`;
  }

  if (link.openAt && now < Date.parse(link.openAt)) {
    const opens = formatWindowMoment(link.openAt);
    return pending(opens ? `Submissions open ${opens}` : "Submissions not open yet");
  }

  if (link.closeAt && now >= Date.parse(link.closeAt)) {
    return pending("Submissions closed");
  }

  return `<a class="lesson-assignment__submit" href="${link.url}" target="_blank" rel="noopener noreferrer">Submit assignment &rarr;</a>`;
};

/** Replaces the submit slots emitted by the lesson renderer with a real button. */
export function withSubmitButtons(
  html: string,
  moduleNumber: number,
  now: number = Date.now(),
  isAdmin = false
): string {
  return html.replace(
    /<p class="lesson-assignment__submit-slot" data-key="([^"]+)"><\/p>/g,
    (_match, key: string) =>
      renderSubmit(ASSIGNMENT_LINKS[`m${moduleNumber}-${key}`], now, isAdmin)
  );
}
