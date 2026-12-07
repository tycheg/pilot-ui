// MenuGroup: the menu (Menu.tsx) draws a group as one tab with the list of
// its screens; the group itself shows its screens' links in place.
import type { MenuGroupProps } from "../../types";

export default function MenuGroup({ children }: MenuGroupProps) {
  return <>{(children ?? []).map((c) => <div key={c.key}>{c.node}</div>)}</>;
}
