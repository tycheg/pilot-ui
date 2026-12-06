import { useLabel } from "@tycheg/reasonr-runtime";
import type { TextProps } from "../../primitives/reasonr-ui";

export default function Text<T>({ value, type, rr }: TextProps<T>) {
  const label = useLabel();
  return <span {...rr.root}>{label(type, value)}</span>;
}
