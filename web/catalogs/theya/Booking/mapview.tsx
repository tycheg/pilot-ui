// The rider's map on MapLibre in the Fareline style: the pickup and the
// dropoff pins, the line between them, the car, a pin fixed in the center
// while the rider moves the map under it, and "fit everything" above the
// sheet. Light or dark follows the system; with reduced motion the map
// jumps instead of flying.
import * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?url";
import { useEffect, useRef } from "react";
import { farelineStyle } from "../../../lib/mapstyle";

maplibregl.setWorkerUrl(workerUrl);

export interface Point {
  lat: number;
  lon: number;
}

/** The car: where it is and which way it goes, degrees from north. */
export interface Car extends Point {
  heading: number;
}

export interface MapState {
  pickup?: Point;
  dropoff?: Point;
  car?: Car;
  /** The pin stays in the center while the rider moves the map: the point it ends at. */
  centerPin?: (p: Point) => void;
  /** The height of the sheet over the map, kept clear when fitting. */
  bottom: number;
}

/** Austin downtown: where the map starts before anything is known. */
const start: Point = { lat: 30.2672, lon: -97.7431 };

const still = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const darkMode = () => typeof matchMedia === "function" && matchMedia("(prefers-color-scheme: dark)").matches;

function marker(kind: "pickup" | "dropoff" | "car"): HTMLElement {
  const el = document.createElement("div");
  el.setAttribute("aria-hidden", "true");
  el.dataset.pin = kind;
  if (kind === "car") {
    // The nose turns with the car's heading; the car's glyph stays upright.
    el.style.position = "relative";
    el.innerHTML =
      '<div data-nose style="position:absolute;inset:-7px;transition:transform .6s"><svg width="48" height="48" viewBox="0 0 48 48"><path d="M24 1l6 9h-12z" fill="#111" stroke="#fff" stroke-width="1.5"/></svg></div>' +
      '<svg width="34" height="34" viewBox="0 0 34 34" style="position:relative"><circle cx="17" cy="17" r="16" fill="#111" stroke="#fff" stroke-width="2"/><path d="M10 19.5l1.6-4.6A2 2 0 0 1 13.5 13.5h7a2 2 0 0 1 1.9 1.4L24 19.5v3a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1V22h-8v.5a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1z" fill="#fff"/></svg>';
  } else {
    const shape = kind === "pickup" ? "border-radius:50%" : "border-radius:2px";
    el.innerHTML = `<div style="width:18px;height:18px;${shape};background:#111;border:3px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4)"></div>`;
  }
  return el;
}

export function RideMapView({ pickup, dropoff, car, centerPin, bottom }: MapState) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const pins = useRef<Record<string, maplibregl.Marker>>({});
  const moved = useRef(centerPin);
  const pinning = useRef(false);
  moved.current = centerPin;

  useEffect(() => {
    if (!box.current) return;
    const m = new maplibregl.Map({
      container: box.current,
      style: farelineStyle(darkMode() ? "dark" : "light"),
      center: [start.lon, start.lat],
      zoom: 12,
      attributionControl: false,
      fadeDuration: still() ? 0 : 300,
    });
    map.current = m;
    // The map's credits sit at the top, clear of the sheet.
    m.addControl(new maplibregl.AttributionControl({ compact: true }), "top-right");
    m.once("load", () => box.current?.querySelector(".maplibregl-ctrl-attrib")?.classList.remove("maplibregl-compact-show"));
    m.on("moveend", () => {
      const c = m.getCenter();
      moved.current?.({ lat: c.lat, lon: c.lng });
    });
    const route = () => {
      if (m.getSource("route")) return;
      m.addSource("route", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
      m.addLayer({ id: "route", type: "line", source: "route", paint: { "line-color": darkMode() ? "#ffffff" : "#111111", "line-width": 4, "line-dasharray": [1, 1.5] } });
    };
    m.on("style.load", route);
    const q = typeof matchMedia === "function" ? matchMedia("(prefers-color-scheme: dark)") : null;
    const restyle = () => m.setStyle(farelineStyle(q?.matches ? "dark" : "light"));
    q?.addEventListener?.("change", restyle);
    // The map follows its box: the sheet and the screen change its size.
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(() => m.resize()) : null;
    ro?.observe(box.current);
    return () => {
      ro?.disconnect();
      q?.removeEventListener?.("change", restyle);
      m.remove();
      map.current = null;
      pins.current = {};
    };
  }, []);

  // The pins, the car and the line between the pickup and the dropoff.
  useEffect(() => {
    const m = map.current;
    if (!m) return;
    const put = (kind: "pickup" | "dropoff" | "car", p?: Point) => {
      const have = pins.current[kind];
      if (!p || (kind === "pickup" && centerPin)) {
        have?.remove();
        delete pins.current[kind];
        return;
      }
      if (have) have.setLngLat([p.lon, p.lat]);
      else pins.current[kind] = new maplibregl.Marker({ element: marker(kind) }).setLngLat([p.lon, p.lat]).addTo(m);
    };
    put("pickup", pickup);
    put("dropoff", dropoff);
    put("car", car);
    const nose = pins.current.car?.getElement().querySelector<HTMLElement>("[data-nose]");
    if (nose && car) nose.style.transform = `rotate(${car.heading}deg)`;
    const draw = () => {
      const line =
        pickup && dropoff && !centerPin
          ? { type: "Feature" as const, properties: {}, geometry: { type: "LineString" as const, coordinates: [[pickup.lon, pickup.lat], [dropoff.lon, dropoff.lat]] } }
          : null;
      (m.getSource("route") as maplibregl.GeoJSONSource | undefined)?.setData({ type: "FeatureCollection", features: line ? [line] : [] });
    };
    if (m.isStyleLoaded()) draw();
    else m.once("idle", draw);
  }, [pickup?.lat, pickup?.lon, dropoff?.lat, dropoff?.lon, car?.lat, car?.lon, car?.heading, !!centerPin]);

  // Fit what there is above the sheet; in pin mode, center the pickup.
  useEffect(() => {
    const m = map.current;
    if (!m) return;
    // The room above the sheet: a small one gets small margins.
    const room = (box.current?.clientHeight ?? 600) - bottom;
    const margin = room > 240 ? 48 : 16;
    const pad = { top: margin + 24, left: margin, right: margin, bottom: bottom + margin / 2 };
    // The pin mode centers the pickup once, as it starts: then the rider
    // moves the map, and the address the pin finds must not move it back.
    if (centerPin) {
      const clear = { top: 0, left: 0, right: 0, bottom };
      if (!pinning.current && pickup) m.jumpTo({ center: [pickup.lon, pickup.lat], zoom: 16, padding: clear });
      else m.setPadding(clear);
      pinning.current = true;
      return;
    }
    pinning.current = false;
    // A fit adds the map's own padding, which the pin mode and a single
    // point leave behind: without clearing it, every fit zooms out further.
    m.setPadding({ top: 0, left: 0, right: 0, bottom: 0 });
    const points = [pickup, dropoff, car].filter((p): p is Point => !!p);
    if (points.length === 1) {
      const opts = { center: [points[0].lon, points[0].lat] as [number, number], zoom: 15, padding: pad };
      if (still()) m.jumpTo(opts);
      else m.easeTo(opts);
    }
    if (points.length > 1) {
      const b = new maplibregl.LngLatBounds();
      for (const p of points) b.extend([p.lon, p.lat]);
      m.fitBounds(b, { padding: pad, maxZoom: 16, animate: !still() });
    }
  }, [pickup?.lat, pickup?.lon, dropoff?.lat, dropoff?.lon, car?.lat, car?.lon, !!centerPin, bottom]);

  return (
    <div className="absolute inset-0">
      <div ref={box} className="h-full w-full" role="img" aria-label="Map" />
      {centerPin && (
        <div className="pointer-events-none absolute left-1/2 -translate-x-1/2" style={{ top: `calc((100% - ${bottom}px) / 2 - 30px)` }} data-pin="center">
          <svg width="28" height="36" viewBox="0 0 28 36" aria-hidden="true">
            <circle cx="14" cy="12" r="11" fill="#111" stroke="#fff" strokeWidth="3" />
            <rect x="12.5" y="22" width="3" height="13" rx="1.5" fill="#111" />
          </svg>
        </div>
      )}
    </div>
  );
}
