import type { Item } from "@tycheg/reasonr-runtime";

/** With gives its query's data to the nodes inside and shows only them. */
export default function With({ children }: { children?: Item[] }) {
  return <>{(children ?? []).map((c) => <div key={c.key}>{c.node}</div>)}</>;
}
