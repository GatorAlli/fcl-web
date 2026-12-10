"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  buildSubmission,
  emptyAnswers,
  getStep,
  limits,
  phoneRequired,
  stepsFor,
  validateStep,
  type AnswerKey,
  type Answers,
  type Errors,
  type StepId,
} from "@/lib/contact-flow";
import {
  buildEmailDraft,
  contactEndpoint,
  newSubmissionId,
  sendContactRequest,
  type EmailDraft,
} from "@/lib/contact-submission";
import { businessDetails } from "@/lib/business-details";
import { solutions } from "@/lib/company-profile";
import { cn } from "@/lib/utils";
import { ContactFormConfirmation } from "./contact-form-confirmation";
import { ChoiceGroup, TextAreaField, TextField } from "./contact-form-fields";
import { buttonVariants, textLink } from "./styles";

const actionButton =
  "px-6 py-[11px] font-contact-ui text-[16px] max-phone:text-[15px] leading-[19px]";
const backButton = cn(textLink, "font-normal hover:text-ink");
const headingClass =
  "mb-3 font-impact text-[clamp(27px,2.7vw,37.8px)] phone:text-[clamp(22.95px,2.29vw,32.13px)] leading-[1] font-normal tracking-[-0.035em] outline-offset-8 supports-[text-box:trim-start_cap_alphabetic]:[text-box:trim-start_cap_alphabetic] max-phone:text-[24.3px]";

type Status = "editing" | "sending" | "sent";

/** Move keyboard focus to a field by answer key. Choice groups focus their first radio. */
function focusField(form: HTMLFormElement | null, key: AnswerKey) {
  const target = form?.querySelector<HTMLElement>(`#cf-${key}`);
  const focusable = target?.matches("input, textarea")
    ? target
    : (target?.querySelector<HTMLElement>("input:checked, input") ?? null);
  focusable?.focus();
}

function initialAnswers(solution: string | null): Answers {
  // Solution pages link here with ?solution=<slug>: open on "project" with it chosen.
  return solutions.some((s) => s.slug === solution)
    ? { ...emptyAnswers, reason: "project", solution: solution! }
    : emptyAnswers;
}

export function ContactForm() {
  const params = useSearchParams();
  const form = useRef<HTMLFormElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const hasMoved = useRef(false);
  const sending = useRef(false);
  const submissionId = useRef<string | null>(null);

  const [answers, setAnswers] = useState(() =>
    initialAnswers(params.get("solution")),
  );
  const [current, setCurrent] = useState<StepId>("reason");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("editing");
  const [submitError, setSubmitError] = useState(false);
  const [draft, setDraft] = useState<EmailDraft>();

  const steps = stepsFor(answers);
  const index = Math.max(steps.indexOf(current), 0);
  const total = steps.length > 1 ? steps.length : null;
  const step = getStep(steps[index], answers);
  // Until a reason is chosen the path is only "reason", which is never the last step.
  const isLast = total !== null && index === steps.length - 1;
  const isSending = status === "sending";
  const view = status === "sent" ? "sent" : current;

  // Move focus to the new question (or the confirmation) after the user changes step,
  // never on first load.
  useEffect(() => {
    if (hasMoved.current) heading.current?.focus();
  }, [view]);

  function setField(key: AnswerKey, value: string) {
    // Any edit makes this a different request, so it gets a fresh duplicate-guard id.
    submissionId.current = null;
    setAnswers((a) => ({ ...a, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
    setSubmitError(false);
  }

  function goTo(id: StepId) {
    hasMoved.current = true;
    setErrors({});
    setSubmitError(false);
    setCurrent(id);
  }

  async function submit(values: Answers) {
    sending.current = true;
    setStatus("sending");
    setSubmitError(false);
    submissionId.current ??= newSubmissionId();
    const submission = buildSubmission(values, submissionId.current);
    try {
      if (contactEndpoint) {
        await sendContactRequest(contactEndpoint, submission);
        setDraft(undefined);
      } else {
        const emailDraft = buildEmailDraft(submission);
        setDraft(emailDraft);
        window.location.assign(emailDraft.href);
      }
      hasMoved.current = true;
      setStatus("sent");
    } catch {
      setSubmitError(true);
      setStatus("editing");
    } finally {
      sending.current = false;
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (sending.current) return;
    const result = validateStep(step.id, answers);
    setErrors(result.errors);
    const firstError = (Object.keys(result.errors) as AnswerKey[])[0];
    if (firstError) {
      focusField(form.current, firstError);
      return;
    }
    setAnswers(result.answers);
    if (isLast) void submit(result.answers);
    else goTo(steps[index + 1]);
  }

  function reset() {
    submissionId.current = null;
    setAnswers(emptyAnswers);
    setDraft(undefined);
    setStatus("editing");
    goTo("reason");
  }

  if (status === "sent") {
    return (
      <ContactFormConfirmation
        outcome={contactEndpoint ? "received" : "draft"}
        name={answers.name}
        email={answers.email}
        draft={draft}
        headingRef={heading}
        onReset={reset}
        onEdit={() => {
          setStatus("editing");
          goTo("contact");
        }}
      />
    );
  }

  const progressText = total
    ? `Step ${index + 1} of ${total}`
    : `Step ${index + 1}`;
  const fill = total ? ((index + 1) / total) * 100 : 8;
  const urgent = step.id === "urgency" && answers.urgency === "urgent";

  return (
    <form
      ref={form}
      aria-label="Contact form"
      aria-busy={isSending}
      noValidate
      onSubmit={onSubmit}
    >
      <div className="mb-8 max-phone:mb-6">
        <p
          className="mb-3 font-data text-[14px] leading-[19px] text-muted max-phone:text-[13px]"
          aria-hidden="true"
        >
          {progressText}
        </p>
        <div
          role="progressbar"
          aria-label="Form progress"
          aria-valuemin={1}
          aria-valuemax={total ?? 6}
          aria-valuenow={index + 1}
          aria-valuetext={progressText}
          className="h-1 w-full overflow-hidden rounded-[2px] bg-rule"
        >
          <div
            className="h-full bg-link motion-safe:transition-[width] motion-safe:duration-300"
            style={{ width: `${fill}%` }}
          />
        </div>
      </div>

      <fieldset
        key={step.id}
        disabled={isSending}
        className="m-0 min-w-0 border-0 p-0 motion-safe:animate-step-in"
      >
        <h2 id="cf-title" ref={heading} tabIndex={-1} className={headingClass}>
          <span className="sr-only">{progressText}: </span>
          <span id="cf-question">{step.title}</span>
        </h2>
        {step.hint && (
          <p
            id="cf-hint"
            className="mb-6 max-w-[52ch] text-[16.5px] leading-[19px] text-muted phone:text-[15.4px]"
          >
            {step.hint}
          </p>
        )}
        {!step.hint && <div className="mb-6" />}

        {step.kind === "choice" && (
          <ChoiceGroup
            id={`cf-${step.id}`}
            name={step.id}
            labelledBy="cf-question"
            describedBy={step.hint ? "cf-hint" : undefined}
            options={step.options}
            columns={step.columns}
            value={answers[step.id]}
            onChange={(value) => setField(step.id, value)}
            error={errors[step.id]}
          />
        )}

        {urgent && (
          <p className="mt-4 text-[16.5px] leading-[19px] phone:text-[15.4px]">
            If anyone is in danger, call us now instead:{" "}
            <a href={`tel:${businessDetails.phone}`}>+880 1711688680</a>.
          </p>
        )}

        {step.kind === "details" && (
          <TextAreaField
            id="cf-details"
            name="details"
            labelledBy="cf-question"
            describedBy="cf-hint"
            rows={6}
            required
            maxLength={limits.details.max}
            value={answers.details}
            onChange={(event) => setField("details", event.target.value)}
            error={errors.details}
          />
        )}

        {step.kind === "contact" && (
          <>
            <TextField
              id="cf-name"
              name="name"
              type="text"
              label="Your name"
              autoComplete="name"
              required
              maxLength={limits.name}
              value={answers.name}
              onChange={(event) => setField("name", event.target.value)}
              error={errors.name}
            />
            <TextField
              id="cf-email"
              name="email"
              type="email"
              inputMode="email"
              label="Email address"
              autoComplete="email"
              required
              maxLength={limits.email}
              value={answers.email}
              onChange={(event) => setField("email", event.target.value)}
              error={errors.email}
            />
            <TextField
              id="cf-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              label={
                phoneRequired(answers)
                  ? "Phone number"
                  : "Phone number (optional)"
              }
              autoComplete="tel"
              required={phoneRequired(answers)}
              maxLength={limits.phone}
              value={answers.phone}
              onChange={(event) => setField("phone", event.target.value)}
              error={errors.phone}
              hint={
                phoneRequired(answers)
                  ? "Needed so we can call you back about an urgent fault."
                  : undefined
              }
            />
            <p className="mb-2 max-w-[52ch] text-[15.4px] leading-[18px] text-muted max-phone:text-[14.3px]">
              See our <Link href="/privacy">Privacy Policy</Link> for how we
              handle your details.
            </p>
            {!contactEndpoint && (
              <p className="mb-2 max-w-[52ch] text-[15.4px] leading-[18px] text-muted max-phone:text-[14.3px]">
                Sending opens a draft in your email app. Nothing is delivered
                until you press Send there.
              </p>
            )}
          </>
        )}
      </fieldset>

      {submitError && (
        <p
          role="alert"
          className="mt-6 max-w-[52ch] text-[16px] leading-[19px] font-bold text-accent max-phone:text-[15px]"
        >
          We could not send your request. Your answers are saved: try again, or
          email{" "}
          <a href={`mailto:${businessDetails.email}`}>
            {businessDetails.email}
          </a>
          .
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          aria-disabled={isSending}
          className={cn(
            buttonVariants(),
            actionButton,
            "aria-disabled:cursor-wait aria-disabled:opacity-65",
          )}
        >
          {isSending
            ? "Sending…"
            : isLast
              ? contactEndpoint
                ? submitError
                  ? "Try again"
                  : "Send request"
                : "Open email draft"
              : "Continue"}
        </button>
        {index > 0 && (
          <button
            type="button"
            className={backButton}
            disabled={isSending}
            onClick={() => goTo(steps[index - 1])}
          >
            Back
          </button>
        )}
      </div>
      <p role="status" className="sr-only">
        {isSending ? "Sending your request" : ""}
      </p>
    </form>
  );
}
