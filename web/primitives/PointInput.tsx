// PointInput is Fareline's own primitive (primitives/map.rr of the model): a
// point chosen on the map, such as a city's center or a base's place. The
// map loads only on a form that shows one.
import { lazy, Suspense } from "react";
import type { PointInputProps } from "./reasonr-ui";

const PointMap = lazy(() => import("./pointMap"));

export default function PointInput<V>(p: PointInputProps<V>) {
  return (
    <Suspense fallback={<div style={{ height: 280 }} />}>
      <PointMap {...(p as PointInputProps<unknown>)} />
    </Suspense>
  );
}
