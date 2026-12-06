import { useLabel, type RR } from "@tycheg/reasonr-runtime";

export default function Text({ value, type, rr }: { value: unknown; type?: string; rr: RR }) {
  const label = useLabel();
  return <span {...rr.root}>{label(type, value as never)}</span>;
}
