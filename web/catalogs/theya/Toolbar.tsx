import { nodes } from "./ui";
import type { ToolbarProps } from "../../primitives/reasonr-ui";

/** An action bar: the screen's actions above its content. */
export default function Toolbar({ children }: ToolbarProps) {
  return <div className="flex flex-wrap gap-2 px-4 pb-2">{nodes(children)}</div>;
}
