import type { Item } from "@tycheg/reasonr-runtime";
import { nodes } from "./ui";

/** Elements in a column, 16 apart. */
export default function Stack({ children }: { children?: Item[] }) {
  return <div className="flex flex-col gap-4 px-4 py-2">{nodes(children)}</div>;
}
