import { titleCase } from "@/lib/title-case";

export function DisplayText({ text }: { text: string }) {
  return <span>{titleCase(text)}</span>;
}
