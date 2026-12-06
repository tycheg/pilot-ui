import { TextField } from "@theya/shadcn/ui/text-field";
import { optional } from "./options";
import type { Any } from "./ui";

/** A phone number in international form: +15125550140. */
export default function PhoneInput({ value, onChange, error, type, rr }: Any) {
  return (
    <TextField widthSize="full"
      {...rr.root}
      type="tel"
      inputMode="tel"
      autoComplete="tel"
      placeholder="+1 512 555 0140"
      error={error || undefined}
      value={(value as string) ?? ""}
      onChange={(e) => {
        const v = e.target.value.replace(/[\s()-]/g, "");
        onChange(v === "" && optional(type) ? undefined : v);
      }}
    />
  );
}
