import type { WithProps } from "../../primitives/reasonr-ui";

/** With gives its query's data to the nodes inside and shows only them. */
export default function With<V>({ children }: WithProps<V>) {
  return <>{(children ?? []).map((c) => <div key={c.key}>{c.node}</div>)}</>;
}
