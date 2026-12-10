"use client";

import { Select } from "@base-ui/react/select";
import { cn } from "@/lib/utils";

type Option = { value: string; label: string };

export function BrandSelect({
  id,
  label,
  name,
  items,
  value,
  onValueChange,
  labelClassName,
  triggerClassName,
  popupClassName,
  itemClassName,
  invalid,
  describedBy,
}: {
  id: string;
  label: string;
  name?: string;
  items: readonly Option[];
  value: string;
  onValueChange: (value: string) => void;
  labelClassName?: string;
  triggerClassName?: string;
  popupClassName?: string;
  itemClassName?: string;
  invalid?: boolean;
  describedBy?: string;
}) {
  const selected = items.find((item) => item.value === value);
  return (
    <>
      <label id={`${id}-label`} htmlFor={id} className={labelClassName}>
        {label}
      </label>
      <Select.Root
        name={name}
        items={items}
        value={value}
        onValueChange={(next) => {
          if (typeof next === "string") onValueChange(next);
        }}
        modal={false}
      >
        <Select.Trigger
          id={id}
          aria-labelledby={`${id}-label ${id}-value`}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={cn(
            "group relative flex min-h-[52px] w-full items-center justify-between gap-6 rounded-[2px] border border-quiet-rule bg-panel py-3 pr-14 pl-4 text-left text-ink aria-[invalid=true]:border-accent",
            triggerClassName,
          )}
        >
          <Select.Value id={`${id}-value`} className="min-w-0">
            {selected?.label}
          </Select.Value>
          <Select.Icon className="pointer-events-none absolute top-1/2 right-4 flex h-5 w-5 -translate-y-1/2 items-center justify-center">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="h-5 w-5 shrink-0 transition-transform duration-[180ms] group-data-popup-open:rotate-180"
            >
              <path
                d="m6 9 6 6 6-6"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner
            side="bottom"
            align="start"
            sideOffset={8}
            alignItemWithTrigger={false}
            className="z-[200]"
          >
            <Select.Popup
              className={cn(
                "max-h-[var(--available-height)] w-[var(--anchor-width)] overflow-y-auto border border-quiet-rule bg-panel p-1.5 text-ink",
                popupClassName,
              )}
            >
              <Select.List className="max-h-[320px] overflow-y-auto">
                {items.map((item) => (
                  <Select.Item
                    key={item.value}
                    value={item.value}
                    className={cn(
                      "flex min-h-11 cursor-pointer items-center justify-between gap-4 px-3 py-2.5 data-highlighted:bg-brand-wash data-highlighted:text-link data-selected:bg-brand-wash data-selected:text-link",
                      itemClassName,
                    )}
                  >
                    <Select.ItemText>{item.label}</Select.ItemText>
                    <Select.ItemIndicator>
                      <svg
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                        className="h-[18px] w-[18px]"
                      >
                        <path
                          d="m4 10 4 4 8-8"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                        />
                      </svg>
                    </Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </>
  );
}
