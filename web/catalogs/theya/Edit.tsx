import { Sheet } from "./sheet";
import type { EditProps } from "../../primitives/reasonr-ui";

/** A button with a command form in a sheet. */
export default function Edit(p: EditProps) {
  return <Sheet {...p} />;
}
