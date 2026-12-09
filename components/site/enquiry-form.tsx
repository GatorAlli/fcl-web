"use client";
import { AnimatedCopy } from "@/components/site/animated-copy";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { sectors, solutions } from "@/lib/company-profile";
import { cn } from "@/lib/utils";
import { BrandSelect } from "./brand-select";
import { buttonVariants, dataLabel, textLink } from "./styles";

const enquiryOptions = [
  { value: "", label: "General enquiry" },
  ...solutions.map((solution) => ({
    value: solution.slug,
    label: solution.title,
  })),
];
/** Optional questionnaire: each answer helps the team scope the enquiry before replying. */
const notSpecified = { value: "", label: "Not specified" };
const facilityOptions = [
  notSpecified,
  ...sectors.map((sector) => ({ value: sector.title, label: sector.title })),
  { value: "Other", label: "Other" },
];
const stageOptions = [
  notSpecified,
  ...[
    "New construction",
    "Upgrade or retrofit",
    "Maintenance and support",
    "Product supply only",
    "Not sure yet",
  ].map((label) => ({ value: label, label })),
];
const timelineOptions = [
  notSpecified,
  ...[
    "Within a month",
    "1 to 3 months",
    "3 to 6 months",
    "More than 6 months",
    "Just exploring",
  ].map((label) => ({ value: label, label })),
];
const questionnaire = [
  ["facility", "Type of facility", facilityOptions],
  ["stage", "Project stage", stageOptions],
  ["timeline", "Timeline", timelineOptions],
] as const;
const minimumMessageLength = 20;
const maximumDraftUrlLength = 2000;

// Contact-form surface styling, shared by every input, textarea and select trigger.
const fieldText =
  "font-contact-ui text-[16px] leading-6 font-normal text-ink placeholder:text-muted placeholder:opacity-100 aria-[invalid=true]:border-accent focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-link focus-visible:outline-offset-[3px]";
const fieldBox =
  "w-full min-w-0 rounded-[2px] border border-quiet-rule bg-paper px-[15px] py-[11px]";
const contactButton = "px-6 py-[11px] font-contact-ui text-[16px] leading-6";
const reviewLink = cn(textLink, "font-normal hover:text-ink");

type Values = {
  name: string;
  email: string;
  company: string;
  phone: string;
  solution: string;
  facility: string;
  stage: string;
  timeline: string;
  location: string;
  message: string;
};
export function EnquiryForm() {
  const params = useSearchParams();
  const form = useRef<HTMLFormElement>(null);
  const reviewHeading = useRef<HTMLHeadingElement>(null);
  const wasReview = useRef(false);
  const [values, setValues] = useState<Values>({
    name: "",
    email: "",
    company: "",
    phone: "",
    solution: solutions.some((s) => s.slug === params.get("solution"))
      ? params.get("solution")!
      : "",
    facility: "",
    stage: "",
    timeline: "",
    location: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>(
    {},
  );
  const [review, setReview] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  useEffect(() => {
    if (review) {
      reviewHeading.current?.focus();
    } else if (wasReview.current) {
      form.current?.querySelector<HTMLElement>("#enquiry-name")?.focus();
    }
    wasReview.current = review;
  }, [review]);

  function change(key: keyof Values, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
    setCopied(false);
  }
  function validate(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = {
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      company: values.company.trim(),
      phone: values.phone.trim(),
      location: values.location.trim(),
      message: values.message.trim(),
    };
    const next: Partial<Record<keyof Values, string>> = {};
    if (!cleaned.name) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned.email))
      next.email = "Enter a valid email address.";
    if (!enquiryOptions.some((option) => option.value === cleaned.solution))
      next.solution = "Choose an option from the list.";
    if (cleaned.message.length < minimumMessageLength)
      next.message =
        "Please describe your requirements in at least 20 characters.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`#enquiry-${first}`)?.focus();
      return;
    }
    setValues(cleaned);
    setCopied(false);
    setCopyError(false);
    setReview(true);
  }
  const solution =
    solutions.find((s) => s.slug === values.solution)?.title ??
    "General enquiry";
  const details = [
    ["Name", values.name],
    ["Email", values.email],
    ["Company", values.company],
    ["Phone", values.phone],
    ["Interest", solution],
    ["Facility", values.facility],
    ["Stage", values.stage],
    ["Timeline", values.timeline],
    ["Location", values.location],
  ] as const;
  const body = `${details
    .map(([label, value]) => `${label}: ${value || "Not provided"}`)
    .join("\n")}\n\n${values.message}`;
  const draft = `mailto:info@felixbd.com?subject=${encodeURIComponent(`Project enquiry: ${solution}`)}`;
  const draftWithBody = `${draft}&body=${encodeURIComponent(body)}`;
  const copyIntoDraft = draftWithBody.length > maximumDraftUrlLength;
  async function copy() {
    try {
      await navigator.clipboard.writeText(body);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  }
  if (review)
    return (
      <section aria-labelledby="review-title">
        <span className={dataLabel}>YOUR ENQUIRY</span>
        <h2
          id="review-title"
          tabIndex={-1}
          ref={reviewHeading}
          className="mb-5 font-impact text-[clamp(36px,3.5vw,50px)] leading-[1.05] font-normal tracking-[-0.035em] supports-[text-box:trim-start_cap_alphabetic]:[text-box:trim-start_cap_alphabetic] max-desktop:text-[44px] max-phone:text-[36px]"
        >
          <AnimatedCopy>Ready to Review</AnimatedCopy>
        </h2>
        <p>
          <AnimatedCopy>
            {copyIntoDraft
              ? "Copy your enquiry, then open the draft in your email app and paste it in."
              : "Check your details below, then open the draft in your email app."}{" "}
            Your enquiry has not been sent.
          </AnimatedCopy>
        </p>
        <dl>
          {details
            .filter(([, value]) => value)
            .map(([label, value]) => (
              <div
                key={label}
                className="grid grid-cols-[96px_minmax(0,1fr)] gap-4 pb-4"
              >
                <dt className="font-data text-[14px] leading-6 font-normal">
                  <AnimatedCopy>{label}</AnimatedCopy>
                </dt>
                <dd className="[overflow-wrap:anywhere]">
                  <AnimatedCopy>{value}</AnimatedCopy>
                </dd>
              </div>
            ))}
        </dl>
        <p className="mt-4 whitespace-pre-wrap">
          <AnimatedCopy>{values.message}</AnimatedCopy>
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <a
            className={cn(buttonVariants(), contactButton)}
            href={copyIntoDraft ? draft : draftWithBody}
            data-analytics-event="enquiry_draft_click"
          >
            Open Email Draft
          </a>
          <button className={reviewLink} onClick={() => setReview(false)}>
            Edit Details
          </button>
          <button className={reviewLink} onClick={copy}>
            {copied ? "Enquiry Copied" : "Copy Enquiry"}
          </button>
        </div>
        <p role="status" className="text-muted">
          <AnimatedCopy>
            {copyError
              ? "Copy is unavailable. Select the details above and copy them manually."
              : copied
                ? "Copied. You can paste it into an email to info@felixbd.com."
                : "Prefer webmail? Copy the enquiry and email info@felixbd.com."}
          </AnimatedCopy>
        </p>
      </section>
    );
  return (
    <form
      ref={form}
      aria-labelledby="enquiry-heading"
      onSubmit={validate}
      noValidate
    >
      <div className="mb-8 max-phone:mb-6">
        <h2
          id="enquiry-heading"
          className="mb-5 font-impact text-[clamp(36px,3.5vw,50px)] leading-[1.05] font-normal tracking-[-0.035em] supports-[text-box:trim-start_cap_alphabetic]:[text-box:trim-start_cap_alphabetic] max-desktop:text-[44px] max-phone:text-[36px]"
        >
          <AnimatedCopy>Project Enquiry</AnimatedCopy>
        </h2>
        <p className="m-0 max-w-[52ch] text-[16px] leading-6">
          <AnimatedCopy>
            Fields marked * are required. We’ll prepare an email draft for you
            to review and send.
          </AnimatedCopy>
        </p>
      </div>
      <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-x-6 max-phone:grid-cols-[minmax(0,1fr)]">
        {(
          [
            ["name", "Your name *", "text", "name"],
            ["email", "Email address *", "email", "email"],
            ["company", "Company", "text", "organization"],
            ["phone", "Phone number", "tel", "tel"],
          ] as const
        ).map(([key, label, type, auto]) => (
          <div className="mb-6" key={key}>
            <label
              htmlFor={`enquiry-${key}`}
              className="mb-2 block text-[16px] leading-6"
            >
              <AnimatedCopy>{label}</AnimatedCopy>
            </label>
            <input
              id={`enquiry-${key}`}
              name={key}
              type={type}
              autoComplete={auto}
              required={key === "name" || key === "email"}
              value={values[key]}
              onChange={(e) => change(key, e.target.value)}
              aria-invalid={Boolean(errors[key])}
              aria-describedby={errors[key] ? `${key}-error` : undefined}
              className={cn(
                fieldBox,
                fieldText,
                "h-12 min-h-12 px-[15px] py-[11px]",
              )}
            />
            <span
              id={`${key}-error`}
              className="mt-1.5 block text-[14px] leading-[22px] text-accent empty:hidden"
            >
              {errors[key] ?? ""}
            </span>
          </div>
        ))}
      </div>
      <div className="mb-6">
        <BrandSelect
          id="enquiry-solution"
          name="solution"
          label="What would you like to discuss?"
          labelClassName="mb-2 block text-[16px] leading-6"
          items={enquiryOptions}
          value={values.solution}
          onValueChange={(value) => change("solution", value)}
          triggerClassName={cn(
            fieldText,
            "min-h-12 py-[11px] pr-12 pl-[15px] font-normal",
          )}
          popupClassName="font-contact-ui [color-scheme:dark]"
          itemClassName="text-[16px] leading-6"
          invalid={Boolean(errors.solution)}
          describedBy={errors.solution ? "solution-error" : undefined}
        />
        {errors.solution && (
          <span
            id="solution-error"
            className="mt-1.5 block text-[14px] leading-[22px] text-accent empty:hidden"
          >
            {errors.solution}
          </span>
        )}
      </div>
      <fieldset className="m-0 mb-2 border-0 p-0">
        <legend className="mb-1 p-0 text-[16px] leading-6 font-bold">
          <AnimatedCopy>About your project</AnimatedCopy>
        </legend>
        <p className="m-0 mb-5 text-[14px] leading-[22px] text-muted">
          Optional. These help us send the right engineer.
        </p>
        <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-x-6 max-phone:grid-cols-[minmax(0,1fr)]">
          {questionnaire.map(([key, label, options]) => (
            <div className="mb-6" key={key}>
              <BrandSelect
                id={`enquiry-${key}`}
                name={key}
                label={label}
                labelClassName="mb-2 block text-[16px] leading-6"
                items={options}
                value={values[key]}
                onValueChange={(value) => change(key, value)}
                triggerClassName={cn(
                  fieldText,
                  "min-h-12 py-[11px] pr-12 pl-[15px] font-normal",
                )}
                popupClassName="font-contact-ui [color-scheme:dark]"
                itemClassName="text-[16px] leading-6"
              />
            </div>
          ))}
          <div className="mb-6">
            <label
              htmlFor="enquiry-location"
              className="mb-2 block text-[16px] leading-6"
            >
              <AnimatedCopy>Project location</AnimatedCopy>
            </label>
            <input
              id="enquiry-location"
              name="location"
              type="text"
              autoComplete="address-level2"
              placeholder="e.g. Gulshan, Dhaka"
              value={values.location}
              onChange={(e) => change("location", e.target.value)}
              className={cn(fieldBox, fieldText, "h-12 min-h-12")}
            />
          </div>
        </div>
      </fieldset>
      <div className="mb-6">
        <label
          htmlFor="enquiry-message"
          className="mb-2 block text-[16px] leading-6"
        >
          <AnimatedCopy>Your project or requirements *</AnimatedCopy>
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          required
          minLength={minimumMessageLength}
          rows={4}
          value={values.message}
          onChange={(e) => change("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby="message-help message-error"
          className={cn(
            fieldBox,
            fieldText,
            "h-36 min-h-[120px] resize-y py-[11px]",
          )}
        />
        <span
          id="message-help"
          className="mt-2 block text-[14px] leading-[22px] text-muted"
        >
          Tell us about the location, type of space and systems you need.
        </span>
        <span
          id="message-error"
          className="mt-1.5 block text-[14px] leading-[22px] text-accent empty:hidden"
        >
          {errors.message ?? ""}
        </span>
      </div>
      <button className={cn(buttonVariants(), contactButton)} type="submit">
        Review Enquiry
      </button>
    </form>
  );
}
