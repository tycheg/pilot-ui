// Choosing a record by searching: all of them when the field opens, the
// matching ones as the user types; the chosen one shows by its label.
import { useEffect, useRef, useState } from "react";
import { SuggestField, useSearch } from "./suggest";
import type { Any } from "./ui";

export default function EntityPicker(p: Any) {
  const labels = useRef<Record<string, string>>({});
  const toOption = (r: Any) => {
    const o = { value: String(p.keyOf(r)), label: String(p.label(r)) };
    labels.current[o.value] = o.label;
    return o;
  };
  const { options, search } = useSearch((text) => p.search(text), toOption);
  const [text, setText] = useState<string | null>(null);
  const chosen = p.value === undefined || p.value === null ? "" : String(p.value);
  useEffect(() => {
    if (chosen && !(chosen in labels.current)) void search("");
  }, [chosen]);
  return (
    <SuggestField
      attrs={p.rr.root}
      text={text ?? (chosen ? labels.current[chosen] ?? chosen : "")}
      error={p.error}
      options={options}
      onFocus={() => void search(text ?? "")}
      onText={(t) => {
        setText(t);
        void search(t);
      }}
      onPick={(o) => {
        setText(null);
        p.onChange(o.value);
      }}
    />
  );
}
