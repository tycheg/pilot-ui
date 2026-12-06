// A command form on the screen: its inputs, its errors, one full-width
// main button.
import { Button } from "@theya/shadcn/ui/button";
import { Fieldset } from "./fieldset";
import type { FormProps } from "../../primitives/reasonr-ui";
import { Errors } from "./ui";

export default function Form(p: FormProps) {
  return (
    <div {...p.rr.root} className="flex flex-col gap-4 px-4 py-4">
      <Fieldset>{p.children}</Fieldset>
      <Errors errors={p.errors} names={p.errorNames} />
      <Button fullWidth size="lg" loading={p.busy} {...p.rr.submit} onClick={() => void p.submit()}>
        {p.caption || "Submit"}
      </Button>
    </div>
  );
}
