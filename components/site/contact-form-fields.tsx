import type { ComponentProps, ReactNode } from "react";
import type { Option } from "@/lib/contact-flow";
import { cn } from "@/lib/utils";

// Surface styling shared by every input and textarea (matches the earlier enquiry form).
const fieldText =
  "font-contact-ui text-[16px] leading-[19px] font-normal text-ink placeholder:text-muted placeholder:opacity-100 aria-[invalid=true]:border-accent focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-link focus-visible:outline-offset-[3px]";
const fieldBox =
  "w-full min-w-0 rounded-[2px] border border-quiet-rule bg-paper px-[15px] py-[11px]";

const choiceCard =
  "group flex min-h-14 cursor-pointer items-center gap-3 rounded-[2px] border border-quiet-rule bg-paper px-4 py-3 font-contact-ui text-[16px] max-phone:text-[15px] leading-[19px] text-ink transition-colors duration-180 hover:border-ink has-checked:border-link has-checked:bg-brand-wash has-focus-visible:outline-2 has-focus-visible:outline-solid has-focus-visible:outline-offset-[3px] has-focus-visible:outline-link motion-reduce:transition-none";
const choiceDot =
  "flex size-5 shrink-0 items-center justify-center rounded-full border border-quiet-rule group-has-checked:border-link";
const choiceDotFill =
  "size-2.5 scale-0 rounded-full bg-link group-has-checked:scale-100 forced-colors:bg-[CanvasText] motion-safe:transition-transform motion-safe:duration-180";

export function FieldError({
  id,
  children,
}: {
  id: string;
  children?: string;
}) {
  return (
    <span
      id={id}
      className="mt-1.5 block text-[14px] leading-[18px] font-bold text-accent empty:hidden max-phone:text-[13px]"
    >
      {children ? (
        <>
          <span className="sr-only">Error: </span>
          {children}
        </>
      ) : null}
    </span>
  );
}

/** Tappable single-choice list built on native radios: arrow keys, grouping and
 *  announcements come from the browser. Selection shows as border, fill and dot. */
export function ChoiceGroup({
  id,
  name,
  labelledBy,
  describedBy,
  options,
  value,
  onChange,
  error,
  columns,
}: {
  id: string;
  name: string;
  labelledBy: string;
  describedBy?: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
  columns: 1 | 2;
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <div
        id={id}
        role="radiogroup"
        aria-labelledby={labelledBy}
        aria-describedby={cn(describedBy, error && errorId) || undefined}
        aria-required="true"
        aria-invalid={error ? true : undefined}
        className={cn(
          "grid gap-3",
          columns === 2 && "grid-cols-2 max-phone:grid-cols-1",
        )}
      >
        {options.map((option) => (
          <label key={option.value} className={choiceCard}>
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            <span aria-hidden="true" className={choiceDot}>
              <span className={choiceDotFill} />
            </span>
            <span className="min-w-0">
              <span className="block">{option.label}</span>
              {option.hint && (
                <span className="mt-0.5 block text-[14px] leading-[18px] text-muted max-phone:text-[13px]">
                  {option.hint}
                </span>
              )}
            </span>
          </label>
        ))}
      </div>
      <FieldError id={errorId}>{error}</FieldError>
    </div>
  );
}

export function TextField({
  id,
  label,
  error,
  hint,
  className,
  ...props
}: Omit<ComponentProps<"input">, "id"> & {
  id: string;
  label: ReactNode;
  error?: string;
  hint?: string;
}) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  return (
    <div className="mb-6">
      <label
        htmlFor={id}
        className="mb-2 block text-[16px] leading-[19px] max-phone:text-[15px]"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={cn(hint && hintId, error && errorId) || undefined}
        className={cn(fieldBox, fieldText, "h-12 min-h-12", className)}
        {...props}
      />
      {hint && (
        <span
          id={hintId}
          className="mt-2 block text-[14px] leading-[18px] text-muted max-phone:text-[13px]"
        >
          {hint}
        </span>
      )}
      <FieldError id={errorId}>{error}</FieldError>
    </div>
  );
}

export function TextAreaField({
  id,
  labelledBy,
  describedBy,
  error,
  className,
  ...props
}: Omit<ComponentProps<"textarea">, "id"> & {
  id: string;
  labelledBy: string;
  describedBy?: string;
  error?: string;
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <textarea
        id={id}
        aria-labelledby={labelledBy}
        aria-invalid={error ? true : undefined}
        aria-describedby={cn(describedBy, error && errorId) || undefined}
        className={cn(
          fieldBox,
          fieldText,
          "h-44 min-h-[144px] resize-y py-[11px]",
          className,
        )}
        {...props}
      />
      <FieldError id={errorId}>{error}</FieldError>
    </div>
  );
}
