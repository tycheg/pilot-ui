import type { Item } from "@tycheg/reasonr-runtime";
import { nodes } from "./ui";

/** An action bar: the screen's actions above its content. */
export default function Toolbar({ children }: { children?: Item[] }) {
  return <div className="flex flex-wrap gap-2 px-4 pb-2">{nodes(children)}</div>;
}
