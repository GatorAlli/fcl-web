// How a finished contact request leaves the browser.
//
// The site is a static export with no server of its own. When the backend developer
// provides a form endpoint, set NEXT_PUBLIC_CONTACT_ENDPOINT at build time and requests
// are POSTed there as JSON. Without it, the form falls back to an email draft the visitor
// sends themselves, and it says so: nothing is claimed as received.
import { businessDetails } from "@/lib/business-details";
import type { ContactSubmission } from "@/lib/contact-flow";

export const contactEndpoint =
  process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() || undefined;

const timeoutMs = 15_000;
const maximumDraftUrlLength = 2000;

export class SubmissionError extends Error {}

/** POST the request. Resolves only on a 2xx response; anything else throws. */
export async function sendContactRequest(
  endpoint: string,
  submission: ContactSubmission,
) {
  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(submission),
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch {
    throw new SubmissionError("The request could not reach the server.");
  }
  if (!response.ok)
    throw new SubmissionError(`The server answered ${response.status}.`);
}

export type EmailDraft = {
  /** mailto link; carries the body only when it fits a safe URL length. */
  href: string;
  bodyIncluded: boolean;
  /** Plain text of the whole request, for copying. */
  text: string;
};

export function buildEmailDraft(submission: ContactSubmission): EmailDraft {
  const text = [
    `Name: ${submission.name}`,
    `Email: ${submission.email}`,
    `Phone: ${submission.phone || "Not provided"}`,
    ...submission.answers.map((a) => `${a.question}: ${a.answer}`),
    "",
    submission.message,
  ].join("\n");
  const base = `mailto:${businessDetails.email}?subject=${encodeURIComponent(
    `Website request: ${submission.reasonLabel}`,
  )}`;
  const withBody = `${base}&body=${encodeURIComponent(text)}`;
  const bodyIncluded = withBody.length <= maximumDraftUrlLength;
  return { href: bodyIncluded ? withBody : base, bodyIncluded, text };
}

export function newSubmissionId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}
