import { Button as TButton } from "@theya/shadcn/ui/button";
import { useContext } from "react";
import type { ButtonProps } from "../../primitives/reasonr-ui";
import { Errors, MainAction } from "./ui";

/** A command in one tap: its errors show under the button. */
export default function Button(p: ButtonProps) {
  const main = useContext(MainAction);
  return (
    <span {...p.rr.root} className="flex flex-col gap-1">
      <TButton appearance={main ? "filled" : "tonal"} tone={main ? undefined : "neutral"} size={main ? "xl" : undefined} fullWidth loading={p.busy} {...p.rr.submit} onClick={() => void p.submit()}>
        {p.caption}
      </TButton>
      <Errors errors={p.errors} names={p.errorNames} />
    </span>
  );
}
