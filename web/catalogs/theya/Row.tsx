import { nodes } from "./ui";
import type { RowProps } from "../../types";

/** Elements in a row, wrapping. */
export default function Row({ children }: RowProps) {
  return <div className="flex flex-wrap items-center gap-3">{nodes(children)}</div>;
}
