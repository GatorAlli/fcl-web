// Guided contact form: the questions, the path each first answer opens, validation
// and the submission payload. Pure data and functions, so the component only renders.
import { sectors, solutions } from "@/lib/company-profile";
import { brandPages } from "@/lib/partners";

export type Option = { value: string; label: string; hint?: string };

export type ReasonId = "project" | "support" | "supply" | "careers" | "other";
export type StepId =
  | "reason"
  | "solution"
  | "facility"
  | "stage"
  | "urgency"
  | "brand"
  | "level"
  | "details"
  | "contact";

export type Answers = Record<
  | "reason"
  | "solution"
  | "facility"
  | "stage"
  | "urgency"
  | "brand"
  | "level"
  | "details"
  | "name"
  | "email"
  | "phone",
  string
>;
export type AnswerKey = keyof Answers;
export type Errors = Partial<Record<AnswerKey, string>>;

export const emptyAnswers: Answers = {
  reason: "",
  solution: "",
  facility: "",
  stage: "",
  urgency: "",
  brand: "",
  level: "",
  details: "",
  name: "",
  email: "",
  phone: "",
};

export const limits = {
  details: { min: 20, max: 2000 },
  name: 100,
  email: 254,
  phone: 30,
} as const;

const notSure = (label: string): Option => ({ value: "not-sure", label });

const reasonOptions: (Option & { value: ReasonId })[] = [
  {
    value: "project",
    label: "Plan a new project or upgrade",
    hint: "Building management, HVAC, fire, security, lighting and more",
  },
  {
    value: "support",
    label: "Get service or support",
    hint: "A fault, inspection or maintenance on an existing system",
  },
  {
    value: "supply",
    label: "Ask about products or brands",
    hint: "Honeywell, Siemens, Danfoss, Belimo, Fike and other partners",
  },
  {
    value: "careers",
    label: "Work with Felix",
    hint: "Jobs and internships",
  },
  { value: "other", label: "Something else" },
];

const solutionOptions: Option[] = [
  ...solutions.map((s) => ({ value: s.slug, label: s.short })),
  notSure("Not sure yet"),
];

const facilityOptions: Option[] = [
  ...sectors.map((s) => ({ value: s.slug, label: s.title })),
  { value: "other", label: "Other" },
];

const stageOptions: Option[] = [
  { value: "new-construction", label: "New construction" },
  { value: "upgrade", label: "Upgrade or retrofit of an existing system" },
  { value: "planning", label: "Still planning" },
];

const urgencyOptions: Option[] = [
  { value: "urgent", label: "Urgent: a system is down or there is a risk" },
  { value: "fault", label: "A fault, but the building is still running" },
  { value: "routine", label: "Routine service or inspection" },
];

const brandOptions: Option[] = [
  ...brandPages.map((b) => ({ value: b.slug, label: b.name })),
  { value: "other", label: "Another brand" },
  notSure("Not sure yet"),
];

const levelOptions: Option[] = [
  { value: "experienced", label: "Experienced engineer or technician" },
  { value: "graduate", label: "Recent graduate or student" },
  { value: "other", label: "Something else" },
];

type ChoiceStep = {
  kind: "choice";
  id: Exclude<StepId, "details" | "contact">;
  /** Short name used in the submission summary. */
  label: string;
  title: string;
  hint?: string;
  options: Option[];
  columns: 1 | 2;
};
type DetailsStep = {
  kind: "details";
  id: "details";
  label: string;
  title: string;
  hint: string;
};
type ContactStep = {
  kind: "contact";
  id: "contact";
  label: string;
  title: string;
  hint: string;
};
export type StepConfig = ChoiceStep | DetailsStep | ContactStep;

const paths: Record<ReasonId, StepId[]> = {
  project: ["reason", "solution", "facility", "stage", "details", "contact"],
  support: ["reason", "solution", "urgency", "details", "contact"],
  supply: ["reason", "brand", "details", "contact"],
  careers: ["reason", "level", "details", "contact"],
  other: ["reason", "details", "contact"],
};

const detailsCopy: Record<ReasonId, { title: string; hint: string }> = {
  project: {
    title: "Tell us about the project",
    hint: "Where it is, the type of space and the systems you need.",
  },
  support: {
    title: "What is happening?",
    hint: "Which equipment, where it is and what you have noticed so far.",
  },
  supply: {
    title: "What do you need?",
    hint: "Product names or model numbers, quantities and where they should go.",
  },
  careers: {
    title: "Tell us about yourself",
    hint: "Your field, your experience and the kind of work you are looking for.",
  },
  other: {
    title: "Tell us what you need",
    hint: "Share as much as you can and we will point you to the right person.",
  },
};

export function isReason(value: string): value is ReasonId {
  return value in paths;
}

/** The questions that apply to the current answers, in order. */
export function stepsFor(answers: Answers): StepId[] {
  return isReason(answers.reason) ? paths[answers.reason] : ["reason"];
}

export function getStep(id: StepId, answers: Answers): StepConfig {
  const reason = isReason(answers.reason) ? answers.reason : "other";
  switch (id) {
    case "reason":
      return {
        kind: "choice",
        id,
        label: "Reason for contact",
        title: "How can we help?",
        hint: "Choose the closest match. We will ask a few short questions next.",
        options: reasonOptions,
        columns: 1,
      };
    case "solution":
      return {
        kind: "choice",
        id,
        label: "System",
        title:
          reason === "support"
            ? "Which system needs attention?"
            : "Which system is this about?",
        hint: "Pick the closest match, or tell us you are not sure.",
        options: solutionOptions,
        columns: 2,
      };
    case "facility":
      return {
        kind: "choice",
        id,
        label: "Type of facility",
        title: "What type of building is it?",
        options: facilityOptions,
        columns: 2,
      };
    case "stage":
      return {
        kind: "choice",
        id,
        label: "Project stage",
        title: "Where is the project now?",
        options: stageOptions,
        columns: 1,
      };
    case "urgency":
      return {
        kind: "choice",
        id,
        label: "Urgency",
        title: "How urgent is it?",
        options: urgencyOptions,
        columns: 1,
      };
    case "brand":
      return {
        kind: "choice",
        id,
        label: "Brand",
        title: "Which brand are you asking about?",
        options: brandOptions,
        columns: 2,
      };
    case "level":
      return {
        kind: "choice",
        id,
        label: "Background",
        title: "What best describes you?",
        hint: "We list no specific vacancies, but we like to hear from people.",
        options: levelOptions,
        columns: 1,
      };
    case "details":
      return {
        kind: "details",
        id,
        label: "Message",
        ...detailsCopy[reason],
      };
    case "contact":
      return {
        kind: "contact",
        id,
        label: "Contact",
        title: "How can we reach you?",
        hint: "We use these details only to reply to your request.",
      };
  }
}

/** True when a phone number is needed to act on the request. */
export function phoneRequired(answers: Answers) {
  return answers.reason === "support" && answers.urgency === "urgent";
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9][0-9\s\-().]*$/;

/** Validate one step. Returns the answers with text trimmed, plus any errors. */
export function validateStep(
  id: StepId,
  answers: Answers,
): { answers: Answers; errors: Errors } {
  const cleaned: Answers = { ...answers };
  const errors: Errors = {};
  const step = getStep(id, answers);

  if (step.kind === "choice") {
    if (!step.options.some((o) => o.value === answers[step.id]))
      errors[step.id] = "Choose one of the options to continue.";
  } else if (step.kind === "details") {
    cleaned.details = answers.details.trim();
    if (cleaned.details.length < limits.details.min)
      errors.details = `Please write at least ${limits.details.min} characters so we can help properly.`;
  } else {
    cleaned.name = answers.name.trim();
    cleaned.email = answers.email.trim();
    cleaned.phone = answers.phone.trim();
    if (!cleaned.name) errors.name = "Please enter your name.";
    if (!emailPattern.test(cleaned.email))
      errors.email = "Enter a valid email address.";
    const digits = cleaned.phone.replace(/\D/g, "").length;
    if (!cleaned.phone) {
      if (phoneRequired(cleaned))
        errors.phone = "Add a phone number so we can call you back.";
    } else if (!phonePattern.test(cleaned.phone) || digits < 7 || digits > 15) {
      errors.phone = "Enter a phone number using digits, spaces, + or -.";
    }
  }
  return { answers: cleaned, errors };
}

/** Human-readable text for a stored answer. */
export function answerLabel(id: StepId, answers: Answers): string {
  const step = getStep(id, answers);
  if (step.kind !== "choice") return answers[id as AnswerKey];
  return (
    step.options.find((o) => o.value === answers[step.id])?.label ??
    answers[step.id]
  );
}

export function firstName(name: string) {
  return name.trim().split(/\s+/)[0] ?? "";
}

export type ContactSubmission = {
  /** Stable across retries of the same request, so a server can drop duplicates. */
  submissionId: string;
  page: "/contact";
  reason: ReasonId;
  reasonLabel: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  /** Answers to the choice questions on the path taken, in order. */
  answers: { question: string; answer: string }[];
};

export function buildSubmission(
  answers: Answers,
  submissionId: string,
): ContactSubmission {
  const reason = isReason(answers.reason) ? answers.reason : "other";
  return {
    submissionId,
    page: "/contact",
    reason,
    reasonLabel: answerLabel("reason", answers),
    name: answers.name,
    email: answers.email,
    phone: answers.phone,
    message: answers.details,
    answers: stepsFor(answers)
      .filter((id) => id !== "details" && id !== "contact")
      .map((id) => ({
        question: getStep(id, answers).label,
        answer: answerLabel(id, answers),
      })),
  };
}
