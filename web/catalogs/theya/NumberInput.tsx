import { TextField } from "@theya/shadcn/ui/text-field";
import type { NumberInputProps } from "../../primitives/reasonr-ui";

/** A number: a decimal or a bigint goes as a string, the rest as a number. */
export default function NumberInput({ value, onChange, error, type, rr }: NumberInputProps) {
  const asString = /^(decimal|bigint)\??$/.test(String(type));
  return (
    <TextField widthSize="full"
      {...rr.root}
      inputMode="decimal"
      className="rr-num"
      error={error || undefined}
      value={value === undefined || value === null ? "" : String(value)}
      onChange={(e) => {
        const s = e.target.value.trim();
        if (s === "") return onChange(undefined);
        if (asString) return onChange(s);
        const n = Number(s);
        if (!Number.isNaN(n)) onChange(n);
      }}
    />
  );
}
