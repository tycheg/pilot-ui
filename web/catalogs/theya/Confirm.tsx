import { Sheet } from "./sheet";
import type { ConfirmProps } from "../../primitives/reasonr-ui";

/** A button with a confirmation: the parameters not passed go into the sheet. */
export default function Confirm(p: ConfirmProps) {
  return <Sheet {...p} danger />;
}
