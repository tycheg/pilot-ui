// Writes the Fareline map styles (lib/mapstyle.ts) as MapLibre style files
// into the build: dist/map/fareline-light.json and fareline-dark.json. The
// engine names them in ui.map (style, style_dark), and every map of every
// app draws in them. Run by npm run build after reasonr-ui build.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { farelineStyle } from "../lib/mapstyle.ts";

const out = process.argv[2] ?? "dist/map";
mkdirSync(out, { recursive: true });
for (const mode of ["light", "dark"] as const) {
  writeFileSync(join(out, `fareline-${mode}.json`), JSON.stringify(farelineStyle(mode), null, 2) + "\n");
}
