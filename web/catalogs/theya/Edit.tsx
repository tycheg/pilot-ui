import { Sheet } from "./sheet";
import type { EditProps } from "../../types";

/** A button with a command form in a sheet. */
export default function Edit(p: EditProps) {
  return <Sheet {...p} />;
}
