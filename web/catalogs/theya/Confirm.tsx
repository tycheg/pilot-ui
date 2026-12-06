import { Sheet } from "./sheet";
import type { Any } from "./ui";

/** A button with a confirmation: the parameters not passed go into the sheet. */
export default function Confirm(p: Any) {
  return <Sheet {...p} danger />;
}
