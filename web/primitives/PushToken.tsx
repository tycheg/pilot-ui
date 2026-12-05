// PushToken is Fareline's own primitive (primitives/push.rr of the model):
// the token the device's notifications go to. With the company's push key
// (VITE_PUSH_KEY, a VAPID public key) and the app's service worker it is
// the browser's push subscription; without them, in test mode, a token the
// device keeps, which the Push fake takes. The store apps give their own.
import { Space, Typography } from "antd";
import { useEffect, useState } from "react";
import type { PushTokenProps } from "./reasonr-ui";

type Env = Record<string, string | undefined>;
const env: Env = (import.meta as unknown as { env?: Env }).env ?? {};

/** Where the device keeps its token. */
export const storageKey = "fareline.device";

/** A token of the device: kept across visits, made once. */
export function deviceToken(storage: Pick<Storage, "getItem" | "setItem"> = window.localStorage): string {
  const kept = storage.getItem(storageKey);
  if (kept) return kept;
  const bytes = new Uint8Array(12);
  // getRandomValues works on plain HTTP too, unlike randomUUID.
  crypto.getRandomValues(bytes);
  const token = "web-" + Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  storage.setItem(storageKey, token);
  return token;
}

/** The browser's push subscription, when the company has a push key and the app a service worker. */
async function subscription(key: string): Promise<string | null> {
  if (!key || !("serviceWorker" in navigator) || !("PushManager" in window)) return null;
  const reg = await navigator.serviceWorker.getRegistration();
  if (!reg) return null;
  const sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key });
  return JSON.stringify(sub);
}

export default function PushToken({ value, onChange, error, rr }: PushTokenProps) {
  const [problem, setProblem] = useState("");
  useEffect(() => {
    if (value) return;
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
    <Space direction="vertical" {...rr.root}>
      <Typography.Text type="secondary" {...rr.input("value")}>
        {value ? `This device: ${value.length > 24 ? value.slice(0, 24) + "…" : value}` : "Asking the device for its token…"}
      </Typography.Text>
      {problem && <Typography.Text type="warning">{problem}</Typography.Text>}
      {error && <Typography.Text type="danger">{error}</Typography.Text>}
    </Space>
  );
}
