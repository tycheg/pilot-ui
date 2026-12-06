// Free text with suggestions: the picked suggestion's key fills the field.
import { SuggestField, useSearch } from "./suggest";
import type { SuggestInputProps } from "../../primitives/reasonr-ui";

/** The typed text is the value: the key of a suggestion is text too. */
export default function SuggestInput<R>(p: SuggestInputProps<R, string>) {
  const { options, search } = useSearch(
    (text) => (text.trim() ? p.suggest(text) : Promise.resolve([])),
    (r) => ({ value: String(p.keyOf(r)), label: String(p.label(r)) }),
  );
  return (
    <SuggestField
      attrs={p.rr.root}
      text={p.value ?? ""}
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
