import L from "leaflet";
import type { LucideIcon } from "lucide-react";
import "leaflet/dist/leaflet.css";
import { createElement, useEffect, useRef } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { byId } from "../lib/categories";
import { useFinder } from "../lib/finder";
import { formatKm } from "../lib/geo";

const NIGERIA: L.LatLngTuple = [9.07, 7.49];

/** Render a lucide icon to an SVG string without pulling in react-dom/server. */
function iconSvg(Icon: LucideIcon) {
  const host = document.createElement("div");
  const root = createRoot(host);
  flushSync(() => root.render(createElement(Icon, { size: 16, strokeWidth: 2.2 })));
  const html = host.innerHTML;
  root.unmount();
  return html;
}

const iconCache = new Map<string, L.DivIcon>();
export function pinIcon(category: Parameters<typeof byId>[0], active: boolean) {
  const key = `${category}-${active}`;
  if (iconCache.has(key)) return iconCache.get(key)!;
  const c = byId(category);
  const svg = iconSvg(c.icon);
  const bg = active ? "#D9F45B" : c.emergency ? "#0B1B33" : "#2563EB";
  const fg = active ? "#0B1B33" : c.emergency ? "#D9F45B" : "#FFFFFF";
  const size = active ? 44 : 36;
  const icon = L.divIcon({
    className: "closa-pin",
    iconSize: [size, size + 8],
    iconAnchor: [size / 2, size + 6],
    popupAnchor: [0, -size],
    html: `<div style="display:flex;flex-direction:column;align-items:center;filter:drop-shadow(0 6px 10px rgba(11,27,51,.28))">
      <div style="width:${size}px;height:${size}px;border-radius:999px;background:${bg};color:${fg};display:grid;place-items:center;border:3px solid #fff">${svg}</div>
      <div style="width:8px;height:8px;background:#fff;transform:rotate(45deg);margin-top:-5px"></div></div>`,
  });
  iconCache.set(key, icon);
  return icon;
}

export const userIcon = L.divIcon({
  className: "closa-pin",
  iconSize: [26, 26],
  iconAnchor: [13, 13],
  html: `<div style="position:relative;width:26px;height:26px">
    <span style="position:absolute;inset:0;border-radius:999px;background:rgba(37,99,235,.35);animation:ping-slow 2.4s cubic-bezier(0,0,.2,1) infinite"></span>
    <span style="position:absolute;inset:3px;border-radius:999px;background:#fff;box-shadow:0 4px 12px rgba(11,27,51,.3)"></span>
    <span style="position:absolute;inset:8px;border-radius:999px;background:#2563EB"></span></div>`,
});

export default function MapView({ className = "" }: { className?: string }) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const layer = useRef<L.LayerGroup | null>(null);
  const userLayer = useRef<L.LayerGroup | null>(null);
  const markers = useRef(new Map<string, L.Marker>());
  const { origin, providers, radiusKm, selectedId, select, place } = useFinder();

  // init
  useEffect(() => {
    if (!el.current || map.current) return;
    const m = L.map(el.current, { zoomControl: false, scrollWheelZoom: false }).setView(NIGERIA, 6);
    L.control.zoom({ position: "bottomright" }).addTo(m);
    // Public OSM tiles are fine for a prototype; use a commercial tile host (or Mapbox/Google) in production.
    L.tileLayer(import.meta.env.VITE_TILE_URL || "https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      className: "closa-tiles",
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(m);
    m.on("focus", () => m.scrollWheelZoom.enable());
    m.on("blur", () => m.scrollWheelZoom.disable());
    layer.current = L.layerGroup().addTo(m);
    userLayer.current = L.layerGroup().addTo(m);
    map.current = m;
    const ro = new ResizeObserver(() => m.invalidateSize());
    ro.observe(el.current);
    return () => {
      ro.disconnect();
      m.remove();
      map.current = null;
    };
  }, []);

  // user + radius
  useEffect(() => {
    const m = map.current;
    if (!m || !userLayer.current) return;
    userLayer.current.clearLayers();
    if (!origin) return;
    L.circle([origin.lat, origin.lng], {
      radius: radiusKm * 1000,
      color: "#2563EB",
      weight: 1,
      fillColor: "#2563EB",
      fillOpacity: 0.05,
      dashArray: "4 6",
    }).addTo(userLayer.current);
    L.marker([origin.lat, origin.lng], { icon: userIcon, zIndexOffset: 1000, keyboard: false })
      .bindTooltip(place?.label ? `You: ${place.label}` : "Your location", { direction: "top", offset: [0, -12] })
      .addTo(userLayer.current);
    const bounds = L.latLng(origin.lat, origin.lng).toBounds(radiusKm * 2000);
    m.flyToBounds(bounds, { duration: 0.9, padding: [20, 20] });
  }, [origin, radiusKm, place?.label]);

  // providers
  useEffect(() => {
    const g = layer.current;
    if (!g) return;
    g.clearLayers();
    markers.current.clear();
    providers.forEach((p) => {
      const mk = L.marker([p.lat, p.lng], {
        icon: pinIcon(p.category, p.id === selectedId),
        title: p.name,
        alt: `${p.name}, ${formatKm(p.distanceKm)} away`,
      })
        .on("click", () => select(p.id))
        .addTo(g);
      markers.current.set(p.id, mk);
    });
  }, [providers, select]); // eslint-disable-line react-hooks/exhaustive-deps

  // selection highlight
  useEffect(() => {
    markers.current.forEach((mk, id) => {
      const p = providers.find((x) => x.id === id);
      if (!p) return;
      mk.setIcon(pinIcon(p.category, id === selectedId));
      mk.setZIndexOffset(id === selectedId ? 900 : 0);
    });
    const p = providers.find((x) => x.id === selectedId);
    if (p && map.current) map.current.panTo([p.lat, p.lng], { animate: true });
  }, [selectedId, providers]);

  return <div ref={el} className={`size-full ${className}`} role="application" aria-label="Map of nearby services" />;
}
