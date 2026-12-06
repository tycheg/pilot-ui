// MenuGroup: the menu (Menu.tsx) draws a group as one tab with the list of
// its screens; the group itself shows its screens' links in place.
import type { Item } from "@tycheg/reasonr-runtime";

export default function MenuGroup({ children }: { children?: Item[] }) {
  return <>{(children ?? []).map((c) => <div key={c.key}>{c.node}</div>)}</>;
}
