import { nodes } from "./ui";
import type { StackProps } from "../../primitives/reasonr-ui";

/** Elements in a column, 16 apart. */
export default function Stack({ children }: StackProps) {
  return <div className="flex flex-col gap-4 px-4 py-2">{nodes(children)}</div>;
}
