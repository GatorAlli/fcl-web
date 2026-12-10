"use client";

import { useState, type Ref } from "react";
import { businessDetails } from "@/lib/business-details";
import { firstName } from "@/lib/contact-flow";
import type { EmailDraft } from "@/lib/contact-submission";
import { cn } from "@/lib/utils";
import { buttonVariants, textLink } from "./styles";

const headingClass =
  "mb-5 font-impact text-[clamp(27px,2.7vw,37.8px)] phone:text-[clamp(22.95px,2.29vw,32.13px)] leading-[1] font-normal tracking-[-0.035em] supports-[text-box:trim-start_cap_alphabetic]:[text-box:trim-start_cap_alphabetic] max-phone:text-[24.3px]";
const actionButton =
  "px-6 py-[11px] font-contact-ui text-[16px] max-phone:text-[15px] leading-[19px]";
const quietAction = cn(textLink, "font-normal hover:text-ink");

type Props = {
  /** "received": delivered to the server. "draft": an email draft was opened for the visitor to send. */
  outcome: "received" | "draft";
  name: string;
  email: string;
  draft?: EmailDraft;
  headingRef: Ref<HTMLHeadingElement>;
  onReset: () => void;
  onEdit: () => void;
};

export function ContactFormConfirmation({
  outcome,
  name,
  email,
  draft,
  headingRef,
  onReset,
  onEdit,
}: Props) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle",
  );
  const first = firstName(name);

  async function copy() {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft.text);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  if (outcome === "draft" && draft) {
    return (
      <section aria-labelledby="cf-confirmation-title">
        <h2
          id="cf-confirmation-title"
          ref={headingRef}
          tabIndex={-1}
          className={headingClass}
        >
          {first ? `Almost there, ${first}.` : "Almost there."} Your email draft
          is ready.
        </h2>
        <p className="mb-3 max-w-[52ch] text-[16.5px] leading-[19px] phone:text-[15.4px]">
          We have <strong>not</strong> received your request yet. Press Send in
          your email app to deliver it to {businessDetails.email}.
          {!draft.bodyIncluded &&
            " Your request is too long to fit in a draft, so copy it below and paste it into the email."}
        </p>
        <p className="mb-6 max-w-[52ch] text-[16.5px] leading-[19px] text-muted phone:text-[15.4px]">
          No email app opened? Copy your request and email it to{" "}
          {businessDetails.email} from any mail service.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a
            className={cn(buttonVariants(), actionButton)}
            href={draft.href}
            data-analytics-event="enquiry_draft_click"
          >
            Open email draft again
          </a>
          <button type="button" className={quietAction} onClick={copy}>
            {copyState === "copied" ? "Request copied" : "Copy request"}
          </button>
          <button type="button" className={quietAction} onClick={onEdit}>
            Edit my answers
          </button>
        </div>
        <p
          role="status"
          className="mt-2 min-h-6 text-[14px] text-muted max-phone:text-[13px]"
        >
          {copyState === "failed"
            ? "Copy is unavailable here. Use Edit my answers, or write to us directly."
            : ""}
        </p>
      </section>
    );
  }

  return (
    <section aria-labelledby="cf-confirmation-title">
      <h2
        id="cf-confirmation-title"
        ref={headingRef}
        tabIndex={-1}
        className={headingClass}
      >
        {first ? `Thank you, ${first}.` : "Thank you."} We have received your
        request.
      </h2>
      <p className="mb-8 max-w-[52ch] text-[16.5px] leading-[19px] phone:text-[15.4px]">
        A copy of your answers is with our team. We will reply to{" "}
        <strong className="[overflow-wrap:anywhere]">{email}</strong>.
      </p>
      <h3 className="mb-3 font-data text-[12.6px] leading-[19px] font-normal text-muted max-phone:text-[11.7px]">
        What happens next
      </h3>
      <ol className="mb-8 grid max-w-[52ch] list-decimal gap-3 pl-5 text-[16.5px] leading-[19px] marker:font-data marker:text-link phone:text-[15.4px]">
        <li>Our team reads your request.</li>
        <li>
          We reply by email. Our office hours are {businessDetails.hoursText}.
        </li>
        <li>
          Want to add something? Email{" "}
          <a href={`mailto:${businessDetails.email}`}>
            {businessDetails.email}
          </a>{" "}
          or call <a href={`tel:${businessDetails.phone}`}>+880 1711688680</a>.
        </li>
      </ol>
      <button type="button" className={quietAction} onClick={onReset}>
        Send another request
      </button>
    </section>
  );
}
