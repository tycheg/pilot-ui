// PushToken is Fareline's own primitive (primitives/push.rr of the model):
// the token the device's notifications go to. With the company's push key
// (VITE_PUSH_KEY, a VAPID public key) and the app's service worker it is
// the browser's push subscription; without them, in test mode, a token the
// device keeps, which the Push fake takes. The store apps give their own.
import { Space, Typography } from "antd";
import { useEffect, useState } from "react";
import type { PushTokenProps } from "../../types";
import { deviceToken, env, subscription } from "../../lib/device";

export { deviceToken, storageKey } from "../../lib/device";

export default function PushToken({ value, onChange, error, rr }: PushTokenProps) {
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
    <Space direction="vertical" {...rr.root}>
      <Typography.Text type="secondary" {...rr.input("value")}>
        {value ? `This device: ${value.length > 24 ? value.slice(0, 24) + "…" : value}` : "Asking the device for its token…"}
      </Typography.Text>
      {problem && <Typography.Text type="warning">{problem}</Typography.Text>}
      {error && <Typography.Text type="danger">{error}</Typography.Text>}
    </Space>
  );
}
