// A button that opens a command form in a sheet from the bottom (Edit), or
// a confirmation (Confirm) when the command has nothing to enter.
import { useState } from "react";
import { Button } from "@theya/shadcn/ui/button";
import { Drawer, DrawerBody, DrawerContent, DrawerFooter, DrawerHeader, DrawerTitle } from "@theya/shadcn/ui/drawer";
import { Fieldset } from "./fieldset";
import type { EditProps } from "../../primitives/reasonr-ui";
import { Errors } from "./ui";

/** Edit and Confirm take the same props: a command with its inputs. */
export function Sheet(p: EditProps & { danger?: boolean }) {
  const [open, setOpen] = useState(false);
  const fields = p.children;
  const save = p.danger ? "Confirm" : "Save";
  return (
    <span {...p.rr.root} className="block">
      <Button
        appearance={p.danger ? "outlined" : "tonal"}
        tone={p.danger ? "danger" : "neutral"}
        fullWidth
        {...p.rr.open}
        onClick={() => setOpen(true)}
      >
        {p.caption}
      </Button>
      <Drawer open={open} onOpenChange={setOpen} direction="bottom">
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>{p.caption}</DrawerTitle>
          </DrawerHeader>
          <DrawerBody className="flex flex-col gap-4">
            {fields.length > 0 && <Fieldset>{fields}</Fieldset>}
            <Errors errors={p.errors} names={p.errorNames} />
          </DrawerBody>
          <DrawerFooter>
            <Button
              fullWidth
              size="lg"
              tone={p.danger ? "danger" : undefined}
              loading={p.busy}
              {...p.rr.submit}
              onClick={async () => {
                if (await p.submit()) setOpen(false);
              }}
            >
              {save}
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </span>
  );
}
