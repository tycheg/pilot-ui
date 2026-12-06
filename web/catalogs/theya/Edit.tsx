import { Sheet } from "./sheet";
import type { Any } from "./ui";

/** A button with a command form in a sheet. */
export default function Edit(p: Any) {
  return <Sheet {...p} />;
}
