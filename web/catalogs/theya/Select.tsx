// One value of an enumeration: segments for a few, a list for more.
import { Select as TSelect, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@theya/shadcn/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@theya/shadcn/ui/toggle-group";
import { useOptions } from "./options";
import type { SelectProps } from "../../primitives/reasonr-ui";

export default function Select<E extends string>({ value, onChange, type, rr }: SelectProps<E>) {
  const options = useOptions(type);
  if (options.length <= 3) {
    return (
      <ToggleGroup {...rr.root} type="single" value={value ?? ""} onValueChange={(v: string) => v && onChange(v as E)} className="w-full">
        {options.map((o) => (
          <ToggleGroupItem key={o.value} value={o.value} className="flex-1">
            {o.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    );
  }
  return (
    <TSelect value={value ?? undefined} onValueChange={(v: string) => onChange(v as E)}>
      <SelectTrigger {...rr.root} widthSize="full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </TSelect>
  );
}
