import { TextField } from "@theya/shadcn/ui/text-field";
import { optional } from "./options";
import type { Any } from "./ui";

export default function TextInput({ value, onChange, error, type, rr }: Any) {
  return (
    <TextField widthSize="full"
      {...rr.root}
      error={error || undefined}
      value={(value as string) ?? ""}
      onChange={(e) => onChange(e.target.value === "" && optional(type) ? undefined : e.target.value)}
    />
  );
}
