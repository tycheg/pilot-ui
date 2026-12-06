// What the ride sheet's parts share: the points on the map, the pin mode,
// the classes loaded for the request, the request's values.
import { createContext, useContext } from "react";
import type { Point } from "./mapview";

export interface ClassOption {
  code: string;
  name: string;
  fare: string | null;
  surge: string;
  minutes: number | null;
}

export interface RideCtx {
  /** The request's pickup and dropoff on the map. */
  setPoints(pickup?: Point, dropoff?: Point): void;
  /** The pin mode: the map moves under a fixed pin; none ends it. */
  setCenterPin(on?: (p: Point) => void): void;
  /** The classes the class options loaded, for the request's button. */
  classes: ClassOption[];
  setClasses(c: ClassOption[]): void;
  /** The request's values: the class options reload when the trip changes. */
  values: Record<string, unknown>;
  setValues(v: Record<string, unknown>): void;
}

export const RideContext = createContext<RideCtx | null>(null);

export const useRide = () => useContext(RideContext);

/** A fare as money: $27.96. */
export const money = (amount: string | number | null | undefined) =>
  amount === null || amount === undefined || amount === "" ? "" : new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(Number(amount));
