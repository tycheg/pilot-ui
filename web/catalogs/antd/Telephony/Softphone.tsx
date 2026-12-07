// Softphone is Fareline's own primitive
// (contexts/Telephony/primitives/softphone.rr of the model): the agent's
// phone in the browser. It registers with the PBX over SIP on a WebSocket as
// the agent's extension while the desk is open, so the PBX can ring it when
// the shift starts, and answers the PBX's ring by itself: the PBX rings it
// into the agent's own conference, and every call the desk takes joins that
// conference. Without a microphone — none, or no permission in three seconds
// — it answers to listen only.  The PBX: VITE_PBX_WS (ws://<the page's
// host>:5066 by default), the SIP domain VITE_PBX_DOMAIN (fareline.local)
// and the agents' password VITE_PBX_PASSWORD (the pilot's PBX gives every
// extension one).
import { Alert, Button, Space, Tag, Typography } from "antd";
import { useEffect, useRef, useState } from "react";
import type { SoftphoneProps } from "../../../types/Telephony";

type Env = Record<string, string | undefined>;
const env: Env = (import.meta as unknown as { env?: Env }).env ?? {};

/** Where the PBX is: its WebSocket, the SIP domain, the password. */
export function pbxConfig(location: { hostname: string; protocol: string }) {
  const scheme = location.protocol === "https:" ? "wss" : "ws";
  return {
    ws: env.VITE_PBX_WS || `${scheme}://${location.hostname}:5066`,
    domain: env.VITE_PBX_DOMAIN || "fareline.local",
    password: env.VITE_PBX_PASSWORD || "fareline",
  };
}

/** What the softphone does now. */
export type PhoneState = "off" | "connecting" | "registered" | "inCall" | "failed";

/** The phone's part of JsSIP: a UA and its sessions. */
interface Session {
  isEstablished(): boolean;
  isEnded(): boolean;
  answer(options: object): void;
  terminate(): void;
  mute(): void;
  unmute(): void;
  on(event: string, f: (e: { originator?: string; cause?: string }) => void): void;
  connection?: RTCPeerConnection;
  direction: "incoming" | "outgoing";
}
interface UA {
  on(event: string, f: (e: { session: Session; cause?: string }) => void): void;
  start(): void;
  stop(): void;
}
export type UAFactory = (cfg: { ws: string; uri: string; password: string }) => Promise<UA>;

/** The real UA: JsSIP over a WebSocket, loaded with the desk alone. */
const jssip: UAFactory = async (cfg) => {
  const { default: JsSIP } = await import("jssip");
  const socket = new JsSIP.WebSocketInterface(cfg.ws);
  return new JsSIP.UA({ sockets: [socket], uri: cfg.uri, password: cfg.password, register: true, session_timers: false }) as unknown as UA;
};

/**
 * usePhone keeps the agent's phone registered while on is true and answers
 * every incoming session: with the microphone, or to listen only.
 */
export function usePhone(extension: string, on: boolean, make: UAFactory = jssip) {
  const [state, setState] = useState<PhoneState>("off");
  const [problem, setProblem] = useState("");
  const [muted, setMuted] = useState(false);
  const session = useRef<Session | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  useEffect(() => {
    if (!on || !extension) {
      setState("off");
      return;
    }
    let ua: UA | null = null;
    let stopped = false;
    const cfg = pbxConfig(window.location);
    setState("connecting");
    setProblem("");
    make({ ws: cfg.ws, uri: `sip:${extension}@${cfg.domain}`, password: cfg.password })
      .then((u) => {
        if (stopped) return;
        ua = u;
        u.on("registered", () => setState((s) => (s === "inCall" ? s : "registered")));
        u.on("registrationFailed", (e) => {
          setState("failed");
          setProblem(`The PBX did not register extension ${extension}: ${e.cause ?? "no answer"}`);
        });
        u.on("newRTCSession", ({ session: s }) => {
          if (s.direction !== "incoming") return;
          session.current = s;
          s.on("confirmed", () => setState("inCall"));
          s.on("ended", () => {
            session.current = null;
            setState("registered");
          });
          s.on("failed", () => {
            session.current = null;
            setState("registered");
          });
          answer(s, audio.current, setProblem);
        });
        u.start();
      })
      .catch((err: unknown) => {
        setState("failed");
        setProblem(String(err));
      });
    return () => {
      stopped = true;
      session.current?.terminate();
      ua?.stop();
    };
  }, [extension, on, make]);
  const toggleMute = () => {
    const s = session.current;
    if (!s) return;
    if (muted) s.unmute();
    else s.mute();
    setMuted(!muted);
  };
  return { state, problem, muted, toggleMute, audio };
}

/** How long the browser may ask for the microphone before the answer. */
const askFor = 3000;

/** answer takes the PBX's ring: with the microphone, else to listen. */
async function answer(s: Session, el: HTMLAudioElement | null, setProblem: (p: string) => void) {
  let audioIn = true;
  try {
    const asked = navigator.mediaDevices?.getUserMedia({ audio: true });
    const stream = await Promise.race([asked, new Promise<undefined>((r) => setTimeout(() => r(undefined), askFor))]);
    stream?.getTracks().forEach((t) => t.stop());
    if (!stream) audioIn = false;
  } catch {
    audioIn = false;
  }
  if (!audioIn) setProblem("No microphone: you hear the calls, the callers do not hear you.");
  s.answer({ mediaConstraints: { audio: audioIn, video: false }, rtcOfferConstraints: { offerToReceiveAudio: true } });
  s.connection?.addEventListener("track", (e: RTCTrackEvent) => {
    if (el && e.streams[0]) {
      el.srcObject = e.streams[0];
      void el.play().catch(() => undefined);
    }
  });
}

const tone: Record<PhoneState, string> = {
  off: "default",
  connecting: "processing",
  registered: "success",
  inCall: "success",
  failed: "error",
};
const label: Record<PhoneState, string> = {
  off: "No softphone",
  connecting: "Connecting to the PBX",
  registered: "Softphone ready",
  inCall: "Softphone in the conference",
  failed: "Softphone not connected",
};

export default function Softphone<V>(p: SoftphoneProps<V> & { make?: UAFactory }) {
  const row = p.data;
  const extension = row ? p.extension(row) : "";
  const desk = row ? p.desk(row) : "offline";
  const phone = usePhone(extension, !!extension, p.make);
  return (
    <Space direction="vertical" style={{ width: "100%" }} {...p.rr.root}>
      <Space wrap>
        <Tag color={tone[phone.state]}>{label[phone.state]}</Tag>
        {extension && <Typography.Text type="secondary">Extension {extension}</Typography.Text>}
        {extension && desk === "offline" && phone.state === "registered" && (
          <Typography.Text type="secondary">The PBX rings it when the shift starts</Typography.Text>
        )}
        {phone.state === "inCall" && (
          <Button size="small" onClick={phone.toggleMute}>
            {phone.muted ? "Unmute" : "Mute"}
          </Button>
        )}
      </Space>
      {phone.problem && <Alert type="warning" showIcon message={phone.problem} />}
      <audio ref={phone.audio} autoPlay />
    </Space>
  );
}
