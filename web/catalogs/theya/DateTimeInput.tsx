import { TextField } from "@theya/shadcn/ui/text-field";
import type { DateTimeInputProps } from "../../primitives/reasonr-ui";

/** A moment in the device's time zone; the value is UTC to the second. */
export default function DateTimeInput({ value, onChange, rr }: DateTimeInputProps) {
  const local = value ? new Date(new Date(value).getTime() - new Date().getTimezoneOffset() * 60_000).toISOString().slice(0, 16) : "";
  return (
    <TextField widthSize="full"
      {...rr.root}
      type="datetime-local"
      value={local}
      onChange={(e) => onChange(e.target.value ? new Date(e.target.value).toISOString().replace(/\.\d{3}Z$/, "Z") : undefined)}
    />
  );
}
