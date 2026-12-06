// A state as a badge: the first state is neutral, the last a success, a
// cancellation or a failure a danger, the rest in progress.
import { Badge } from "@theya/shadcn/ui/badge";
import { useLabel, type RR } from "@tycheg/reasonr-runtime";
import { useValues } from "./values";

const bad = /cancel|declin|fail|reject|block|expired|lapsed|removed|archived/i;

export default function StateBadge({ value, type, rr }: { value: unknown; type?: string; rr: RR }) {
  const values = useValues(type);
  const label = useLabel();
  if (value === null || value === undefined) return null;
  const i = values.findIndex((v) => v.value === value);
  const tone = bad.test(String(value)) ? "danger" : i === values.length - 1 && i > 0 ? "success" : i <= 0 ? "neutral" : "info";
  return <Badge {...rr.root} tone={tone as never}>{label(type, value as never)}</Badge>;
}
