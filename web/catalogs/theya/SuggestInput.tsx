// Free text with suggestions: the picked suggestion's key fills the field.
import { SuggestField, useSearch } from "./suggest";
import type { Any } from "./ui";

export default function SuggestInput(p: Any) {
  const { options, search } = useSearch(
    (text) => (text.trim() ? p.suggest(text) : Promise.resolve([])),
    (r) => ({ value: String(p.keyOf(r)), label: String(p.label(r)) }),
  );
  return (
    <SuggestField
      attrs={p.rr.root}
      text={(p.value as string) ?? ""}
      error={p.error}
      options={options}
      onText={(t) => {
        p.onChange(t || undefined);
        void search(t);
      }}
      onPick={(o) => p.onChange(o.value)}
    />
  );
}
