import { Badge } from "@theya/shadcn/ui/badge";
import { useLabel, type RR } from "@tycheg/reasonr-runtime";

export default function Tag({ value, type, rr }: { value: unknown; type?: string; rr: RR }) {
  const label = useLabel();
  if (value === null || value === undefined) return null;
  return <Badge {...rr.root}>{label(type, value as never)}</Badge>;
}
