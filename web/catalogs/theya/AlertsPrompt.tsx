// AlertsPrompt (primitives/ride.rr of the model): the ride sheet's offer to
// hear of the driver on this device, at the moment it matters — once a ride
// is booked. Turn on sends the device's token (the token input stays
// mounted, hidden, and fills itself); Not now says where to turn alerts on
// later and does not ask again on this device.
import { useEffect, useRef, useState } from "react";
import { Button } from "@theya/shadcn/ui/button";
import { Bell } from "iconoir-react";
import type { Item } from "@tycheg/reasonr-runtime";
import { Errors, TokenGate, type Any } from "./ui";

/** Where the device remembers the rider said Not now. */
export const declinedKey = "fareline.alerts.declined";

const remembered = (): boolean => {
  try {
    return localStorage.getItem(declinedKey) === "1";
  } catch {
    return false;
  }
};

export default function AlertsPrompt(p: Any) {
  const [declined, setDeclined] = useState(remembered);
  const [justNow, setJustNow] = useState(false);
  // Turn on arms the token input: the device gives its token, then the
  // request goes (a test sets the token itself and taps the same button).
  const [armed, setArmed] = useState(false);
  const sent = useRef(false);
  const token = (p.values as Record<string, unknown> | undefined)?.token;
  useEffect(() => {
    if (armed && token && !sent.current) {
      sent.current = true;
      void p.submit().then((ok: boolean) => (sent.current = ok));
    }
  }, [armed, token]);
  const inputs = (
    <TokenGate.Provider value={{ armed }}>
      <div hidden>
        {((p.children ?? []) as Item[]).map((c) => <div key={c.key}>{c.node}</div>)}
      </div>
    </TokenGate.Provider>
  );
  if (declined && !justNow) return <div {...p.rr.root} hidden>{inputs}</div>;
  if (justNow) {
    return (
      <div {...p.rr.root} className="text-body-s text-[var(--color-text-text-subtle)]">
        {inputs}
        No alerts on this device. You can turn them on in Account → Notifications.
      </div>
    );
  }
  return (
    <div {...p.rr.root} className="flex flex-col gap-3 rounded-[var(--size-border-radius-border-radius-3xl)] bg-[var(--color-bg-neutral-bg-neutral-subtle)] p-4">
      {inputs}
      <div className="flex gap-3">
        <Bell className="shrink-0" aria-hidden="true" />
        <div className="flex flex-col gap-1">
          <p className="text-heading-xs">Know when your driver arrives</p>
          <p className="text-body-s text-[var(--color-text-text-subtle)]">We'll send a notification to this device when the driver is on the way and at the pickup.</p>
        </div>
      </div>
      <Errors errors={p.errors} names={p.errorNames} />
      <div className="flex gap-2">
        <Button
          appearance="ghost"
          tone="neutral"
          className="flex-1"
          onClick={() => {
            try {
              localStorage.setItem(declinedKey, "1");
            } catch {
              // no storage: it asks again next time
            }
            setDeclined(true);
            setJustNow(true);
          }}
        >
          Not now
        </Button>
        <Button
          className="flex-1"
          loading={p.busy || (armed && !token)}
          {...p.rr.submit}
          onClick={() => {
            sent.current = false;
            setArmed(true);
            // An emptied token (a test) is sent as is: the engine answers.
            if (token === "" || (armed && token)) void p.submit();
          }}
        >
          Turn on
        </Button>
      </div>
    </div>
  );
}
