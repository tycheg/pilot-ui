import { Switch } from "@theya/shadcn/ui/switch";
import type { Any } from "./ui";

/** A yes or no as a switch. */
export default function Checkbox({ value, onChange, rr }: Any) {
  return <Switch {...rr.root} checked={!!value} onCheckedChange={(v) => onChange(!!v)} />;
}
