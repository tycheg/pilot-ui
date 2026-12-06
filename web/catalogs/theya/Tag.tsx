import { Badge } from "@theya/shadcn/ui/badge";
import { useLabel } from "@tycheg/reasonr-runtime";
import type { TagProps } from "../../primitives/reasonr-ui";

export default function Tag<E extends string>({ value, type, rr }: TagProps<E>) {
  const label = useLabel();
  if (value === null || value === undefined) return null;
  return <Badge {...rr.root}>{label(type, value)}</Badge>;
}
