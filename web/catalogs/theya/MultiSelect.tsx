// Several values of an enumeration as chips that toggle.
import { Chip } from "@theya/shadcn/ui/chip";
import { useOptions } from "./options";
import type { MultiSelectProps } from "../../primitives/reasonr-ui";

export default function MultiSelect<E extends string>({ value, onChange, type, rr }: MultiSelectProps<E>) {
  const options = useOptions(type);
  const chosen = new Set<string>(value ?? []);
  return (
    <div {...rr.root} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <Chip
          key={o.value}
          toggleable
          pressed={chosen.has(o.value)}
          onPressedChange={(on) => {
            const next = new Set(chosen);
            if (on) next.add(o.value);
            else next.delete(o.value);
            onChange(options.map((x) => x.value).filter((v): v is E => next.has(v)));
          }}
        >
          {o.label}
        </Chip>
      ))}
    </div>
  );
}
