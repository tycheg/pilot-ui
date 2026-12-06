// Money (primitives/ride.rr of the model): an amount in dollars — always
// with its currency, in digits of one width.
import { money } from "./ride";
import type { MoneyProps } from "../../primitives/reasonr-ui";

export default function Money({ value, rr }: MoneyProps) {
  if (value === null || value === undefined || value === "") return null;
  return <span {...rr.root} className="rr-num">{money(value)}</span>;
}
