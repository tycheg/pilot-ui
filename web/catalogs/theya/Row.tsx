import type { Item } from "@tycheg/reasonr-runtime";
import { nodes } from "./ui";

/** Elements in a row, wrapping. */
export default function Row({ children }: { children?: Item[] }) {
  return <div className="flex flex-wrap items-center gap-3">{nodes(children)}</div>;
}
