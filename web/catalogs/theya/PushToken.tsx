// PushToken on Theya (primitives/push.rr of the model): the token the
// device's notifications go to — the browser's push subscription with the
// company's push key, otherwise a token the device keeps.
import { useEffect, useState } from "react";
import { deviceToken, env, subscription } from "../../lib/device";
import type { Any } from "./ui";

export default function PushToken({ value, onChange, error, rr }: Any) {
  const [problem, setProblem] = useState("");
  useEffect(() => {
    // Only an untouched field asks the device: an empty one set on purpose
    // stays empty (the engine says the token is required).
    if (value !== undefined && value !== null) return;
    let stopped = false;
    subscription(env.VITE_PUSH_KEY ?? "")
      .catch((err: unknown) => {
        setProblem(`The browser did not subscribe: ${String(err)}`);
        return null;
      })
      .then((sub) => {
        if (!stopped) onChange(sub ?? deviceToken());
      });
    return () => {
      stopped = true;
    };
  }, [value, onChange]);
  return (
    <div {...rr.root} className="flex flex-col gap-1">
      <span {...rr.input("value")} className="text-body-s text-[var(--color-text-text-subtle)]">
        {value ? "This device is ready for notifications" : "Asking the device…"}
      </span>
      {problem && <span className="text-body-s text-[var(--color-text-text-warning)]">{problem}</span>}
      {error && <span className="text-body-s text-[var(--color-text-text-danger)]">{String(error)}</span>}
    </div>
  );
}
