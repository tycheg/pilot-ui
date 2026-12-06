import { Switch } from "@theya/shadcn/ui/switch";
import type { CheckboxProps } from "../../primitives/reasonr-ui";

/** A yes or no as a switch. */
export default function Checkbox({ value, onChange, rr }: CheckboxProps) {
  return <Switch {...rr.root} checked={!!value} onCheckedChange={(v) => onChange(!!v)} />;
}
