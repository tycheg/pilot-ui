# Pilot: UI

The UI developers' part: implementations of the model's own primitives. `web/` is React; `mobile/` (React Native) comes with mobile apps. The model ([pilot-model](https://github.com/tycheg/pilot-model)) is read, not edited: `make deps` checks out the version the primitives are built against (`MODEL` in the Makefile) into `.deps/pilot-model` and puts its modules into the module cache; `PILOT_MODEL=<a checkout>` takes another one.

| What | Where |
|---|---|
| Own `Tag` implementation: employee and invitation statuses in color; replaces the catalog primitive | `web/primitives/Tag.tsx` |
| Own `PointInput`, declared by the model (`primitives/map.rr`): a point chosen on the map (MapLibre GL, the app's tiles), such as a city's center or a base's place | `web/primitives/PointInput.tsx`, `pointMap.tsx` |
| Own `CardForm`, declared by the model (`primitives/card.rr`): a card for Stripe — in test mode one of Stripe's test cards | `web/primitives/CardForm.tsx` |
| Own `Softphone`, declared by the model (`primitives/softphone.rr`): the agent's phone in the browser (JsSIP) — registered with the PBX over SIP on a WebSocket as the agent's extension, it answers the PBX's ring into the agent's conference over WebRTC. The PBX is `VITE_PBX_WS` (`ws://<the page's host>:5066`), the SIP domain `VITE_PBX_DOMAIN` (`fareline.local`) and the agents' password `VITE_PBX_PASSWORD` at build time; without a microphone it answers to listen | `web/primitives/Softphone.tsx` |
| Own `PushToken`, declared by the model (`primitives/push.rr`): the device's token for notifications — the browser's push subscription with the company's push key `VITE_PUSH_KEY` (a VAPID public key) and the app's service worker; without them a token the device keeps (`localStorage`), which the model's `Push` fake takes | `web/primitives/PushToken.tsx` |
| Primitive interfaces generated from the model (`reasonr build --ui-types`) | `web/primitives/reasonr-ui.ts` |

```sh
make tools deps     # reasonr and reasonrd of the released framework, the model of the pinned version
cd web && npm install
npm run types        # implementation interfaces from the model: primitives/reasonr-ui.ts
npm run typecheck    # implementations against the interfaces
npm test             # implementation tests (Vitest, jsdom)
npm run dev          # Vite with hot reload: apps and /ui/_primitives; the API is reasonrd dev on :8080
npm run build        # the UI build in web/dist with the reasonr-ui.json manifest; the platform puts it into the image
```

UI commands are `reasonr-ui` of the standard engine (package `@tycheg/reasonr-vite`): it owns the Vite and Vitest configurations, the page and the runtime entry point. `reasonr-ui` from PATH (`npm install -g @tycheg/reasonr-vite`) finds the UI build (`package.json` with `@tycheg/reasonr-vite` above or below), installs its packages if missing and runs its script: `reasonr-ui dev`, `test`, `types`, `typecheck`, `build`. `web/` holds only `package.json`, `tsconfig.json` (one `extends` line) and `primitives/*.tsx` with tests. `npm run dev` proxies `/app`, `/api` and WebSocket to the engine (`--engine`, `http://localhost:8080` by default): run `reasonrd dev ../.deps/pilot-model/src` next to it (or `reasonrd dev --ui http://localhost:5173 …`, then `/ui/` opens from the engine too). The `/ui/_primitives` page shows own and catalog primitives for display and input on values of the model's types.

Until a primitive has an implementation, the automatic UI is drawn in its place.

`make check` runs what CI does: the interfaces from the model match the committed `primitives/reasonr-ui.ts`, typecheck, the tests and the build. A release is a tag `vX.Y.Z`: [pilot-platform](https://github.com/tycheg/pilot-platform) builds the UI of that version into its image.
