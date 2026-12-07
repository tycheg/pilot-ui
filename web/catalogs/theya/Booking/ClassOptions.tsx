// ClassOptions (Booking's own, contexts/Booking/primitives/ride.rr of the
// model): the classes to choose as compact rows — the class and how soon a
// car comes on the left, the fare on the right; the chosen one is outlined.
// They reload when the trip changes.
import { useEffect, useState } from "react";
import { Car } from "iconoir-react";
import type { ClassOptionsProps, RideOption } from "../../../types/Booking";
import { useRide } from "./ride";
import { money } from "../ui";

export default function ClassOptions(p: ClassOptionsProps) {
  const ride = useRide();
  const [list, setList] = useState<RideOption[]>([]);
  const key = JSON.stringify(ride?.values ? [ride.values.pickupAddress, ride.values.dropoffAddress, ride.values.rideExtras, ride.values.pickupTime] : []);
  useEffect(() => {
    let stopped = false;
    p.options()
      .then((rows) => {
        if (stopped) return;
        setList(rows ?? []);
        ride?.setClasses(rows ?? []);
      })
      .catch(() => !stopped && setList([]));
    return () => {
      stopped = true;
    };
  }, [key]);
  return (
    <div {...p.rr.root} role="radiogroup" aria-label="Choose a ride" className="flex flex-col gap-1">
      {list.map((c) => {
        const on = p.value === c.code;
        return (
          <button
            key={c.code}
            type="button"
            role="radio"
            aria-checked={on}
            data-value={c.code}
            onClick={() => p.onChange(c.code)}
            className={
              "flex h-14 w-full items-center gap-3 rounded-[var(--size-border-radius-border-radius-3xl)] border-2 px-3 text-start " +
              (on ? "border-[var(--color-text-text)] bg-[var(--color-bg-neutral-bg-neutral-subtle)]" : "border-transparent")
            }
          >
            <Car className="shrink-0" aria-hidden="true" />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-body-m font-semibold">{c.name}</span>
              <span className="text-body-s text-[var(--color-text-text-subtle)]">{c.minutes != null ? `${c.minutes} min away` : "No cars near right now"}</span>
            </span>
            <span className="text-heading-xs rr-num shrink-0">
              {c.fare != null ? money(c.fare) : ""}
              {Number(c.surge) > 1 ? <span className="text-body-s text-[var(--color-text-text-subtle)]"> ×{c.surge}</span> : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}
