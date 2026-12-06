// Money (primitives/ride.rr of the model): an amount in dollars — always
// with its currency, in digits of one width.
import type { RR } from "@tycheg/reasonr-runtime";
import { money } from "./ride";

export default function Money({ value, rr }: { value: unknown; rr: RR }) {
  if (value === null || value === undefined || value === "") return null;
  return <span {...rr.root} className="rr-num">{money(value as string)}</span>;
}
