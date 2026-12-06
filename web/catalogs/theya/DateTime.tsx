import { useLabel, useScreen, type RR } from "@tycheg/reasonr-runtime";

/** A moment, in the record's zone when it has one. */
export default function DateTime({ value, zone, rr }: { value: unknown; zone?: string; rr: RR }) {
  const label = useLabel();
  const { manifest } = useScreen();
  if (zone && value) {
    const fmt = new Intl.DateTimeFormat(manifest?.lang || undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: String(zone) });
    return <span {...rr.root}>{fmt.format(new Date(String(value)))}</span>;
  }
  return <span {...rr.root}>{label("timestamp", value as never)}</span>;
}
