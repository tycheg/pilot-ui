import { TextField } from "@theya/shadcn/ui/text-field";
import { optional } from "./options";
import type { TextInputProps } from "../../primitives/reasonr-ui";

export default function TextInput({ value, onChange, error, type, rr }: TextInputProps) {
  return (
    <TextField widthSize="full"
      {...rr.root}
      error={error || undefined}
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value === "" && optional(type) ? undefined : e.target.value)}
    />
  );
}
