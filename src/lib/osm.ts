import { CATEGORIES, type CategoryId } from "./categories";
import { distanceKm, estimateMinutes, type LatLng } from "./geo";

/**
 * Provider discovery backed by OpenStreetMap (Overpass API) and
 * address lookup via Nominatim. These are real, public datasets —
 * but listings are community-mapped, NOT verified Closa partners,
 * and carry no live availability.
 */

/** Public Overpass mirrors are best-effort; we try each in turn. Use your own instance in production. */
const OVERPASS_ENDPOINTS = [
  import.meta.env.VITE_OVERPASS_URL,
  "https://overpass-api.de/api/interpreter",
  "https://overpass.private.coffee/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter",
].filter(Boolean) as string[];
const NOMINATIM =
  import.meta.env.VITE_NOMINATIM_URL || "https://nominatim.openstreetmap.org";

export interface Provider {
  id: string;
  name: string;
  named: boolean;
  category: CategoryId;
  lat: number;
  lng: number;
  distanceKm: number;
  etaMin: number;
  address?: string;
  phone?: string;
  website?: string;
  openingHours?: string;
  /** "24/7" flag from opening_hours, the only availability signal OSM offers. */
  open247: boolean;
  source: "openstreetmap" | "demo";
  verified: false;
  rating: null;
  osmUrl: string;
}

type Tags = Record<string, string>;

const has = (t: Tags, k: string, v?: string) => (v ? t[k] === v : k in t);
const nameMatch = (t: Tags, re: RegExp) => !!t.name && re.test(t.name);

/** Decide which category an OSM element belongs to (first match wins). */
function classify(t: Tags): CategoryId | null {
  if (has(t, "emergency", "ambulance_station") || has(t, "amenity", "ambulance_station"))
    return "ambulance";
  if (has(t, "amenity", "hospital") || has(t, "amenity", "clinic") || has(t, "healthcare", "hospital"))
    return "hospital";
  if (has(t, "amenity", "pharmacy") || has(t, "healthcare", "pharmacy")) return "pharmacy";
  if (has(t, "service:vehicle:towing", "yes") || nameMatch(t, /tow(ing)?\b|recovery/i))
    return "towing";
  if (has(t, "shop", "tyres") || nameMatch(t, /vulcani[sz]|tyre|tire|auto ?electric/i))
    return "tyre";
  if (has(t, "amenity", "fuel") || has(t, "shop", "car_parts")) return "fuel";
  if (has(t, "shop", "car_repair") || has(t, "craft", "mechanic")) return "mechanic";
  return null;
}

function buildAddress(t: Tags) {
  const parts = [
    [t["addr:housenumber"], t["addr:street"]].filter(Boolean).join(" "),
    t["addr:suburb"] || t["addr:district"],
    t["addr:city"] || t["addr:state"],
  ].filter(Boolean);
  return parts.length ? parts.join(", ") : undefined;
}

interface OverpassEl {
  type: "node" | "way" | "relation";
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Tags;
}

async function overpass(query: string, signal?: AbortSignal): Promise<{ elements: OverpassEl[] }> {
  let lastErr: unknown;
  for (const url of OVERPASS_ENDPOINTS) {
    if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
    const timeout = AbortSignal.timeout(14000);
    try {
      const res = await fetch(url, {
        method: "POST",
        body: new URLSearchParams({ data: query }),
        signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
      });
      if (!res.ok) throw new Error(`status ${res.status}`);
      const json = await res.json(); // throws on HTML/XML error pages
      if (!Array.isArray(json.elements)) throw new Error("bad payload");
      if (json.remark && /error/i.test(json.remark) && !json.elements.length) throw new Error(json.remark);
      return json;
    } catch (e) {
      if (signal?.aborted) throw e;
      lastErr = e;
    }
  }
  throw new Error("The public map data service is unavailable", { cause: lastErr });
}

export async function findProviders(
  origin: LatLng,
  categories: CategoryId[],
  radiusKm: number,
  signal?: AbortSignal,
): Promise<Provider[]> {
  const wanted = CATEGORIES.filter((c) => categories.includes(c.id));
  const r = Math.round(radiusKm * 1000);
  const around = `(around:${r},${origin.lat.toFixed(5)},${origin.lng.toFixed(5)})`;
  const selectors = wanted.flatMap((c) => c.osm.map((s) => `${s}${around};`)).join("");
  const query = `[out:json][timeout:25];(${selectors});out center tags 300;`;

  const json = await overpass(query, signal);

  const seen = new Set<string>();
  const out: Provider[] = [];
  for (const el of json.elements) {
    const t = el.tags ?? {};
    const lat = el.lat ?? el.center?.lat;
    const lng = el.lon ?? el.center?.lon;
    if (lat == null || lng == null) continue;
    const category = classify(t);
    if (!category || !categories.includes(category)) continue;
    const id = `${el.type}/${el.id}`;
    if (seen.has(id)) continue;
    seen.add(id);
    const d = distanceKm(origin, { lat, lng });
    const cat = CATEGORIES.find((c) => c.id === category)!;
    out.push({
      id,
      name: t.name || t.brand || t.operator || `Unnamed ${cat.short.toLowerCase()}`,
      named: !!(t.name || t.brand || t.operator),
      category,
      lat,
      lng,
      distanceKm: d,
      etaMin: estimateMinutes(d),
      address: buildAddress(t),
      phone: t.phone || t["contact:phone"] || t["contact:mobile"],
      website: t.website || t["contact:website"],
      openingHours: t.opening_hours,
      open247: t.opening_hours === "24/7",
      source: "openstreetmap",
      verified: false,
      rating: null,
      osmUrl: `https://www.openstreetmap.org/${id}`,
    });
  }
  return out.sort((a, b) => a.distanceKm - b.distanceKm).slice(0, 80);
}

export interface Place extends LatLng {
  label: string;
  full: string;
}

function shortLabel(addr: Record<string, string> | undefined, fallback: string) {
  if (!addr) return fallback.split(",").slice(0, 2).join(",");
  const first = addr.road || addr.neighbourhood || addr.suburb || addr.amenity;
  const second = addr.city || addr.town || addr.county || addr.state;
  return [first, second].filter(Boolean).join(", ") || fallback.split(",")[0];
}

export async function reverseGeocode(p: LatLng, signal?: AbortSignal): Promise<Place> {
  const url = `${NOMINATIM}/reverse?format=jsonv2&zoom=17&addressdetails=1&lat=${p.lat}&lon=${p.lng}`;
  const res = await fetch(url, { signal, headers: { "Accept-Language": "en" } });
  if (!res.ok) throw new Error("Address lookup failed");
  const j = await res.json();
  return { ...p, full: j.display_name ?? "", label: shortLabel(j.address, j.display_name ?? "") };
}

export async function searchPlaces(q: string, signal?: AbortSignal): Promise<Place[]> {
  const run = async (extra: string) => {
    const url = `${NOMINATIM}/search?format=jsonv2&addressdetails=1&limit=5${extra}&q=${encodeURIComponent(q)}`;
    const res = await fetch(url, { signal, headers: { "Accept-Language": "en" } });
    if (!res.ok) throw new Error("Search failed");
    const j = (await res.json()) as Array<{
      lat: string;
      lon: string;
      display_name: string;
      address?: Record<string, string>;
    }>;
    return j.map((r) => ({
      lat: +r.lat,
      lng: +r.lon,
      full: r.display_name,
      label: shortLabel(r.address, r.display_name),
    }));
  };
  // Prefer Nigerian results first, then fall back to anywhere.
  const ng = await run("&countrycodes=ng");
  return ng.length ? ng : run("");
}

export const directionsUrl = (to: LatLng, from?: LatLng) =>
  `https://www.google.com/maps/dir/?api=1${
    from ? `&origin=${from.lat},${from.lng}` : ""
  }&destination=${to.lat},${to.lng}`;

/**
 * DEMO ONLY — fabricated placeholder listings scattered around the user,
 * shown only when the user explicitly opts in after live data fails.
 * Every item is named and flagged as a demo so it can't be mistaken for a real business.
 */
export function demoProviders(origin: LatLng, categories: CategoryId[], radiusKm: number): Provider[] {
  let seed = Math.round(origin.lat * 1e4) ^ Math.round(origin.lng * 1e4);
  const rand = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const out: Provider[] = [];
  categories.forEach((category) => {
    const cat = CATEGORIES.find((c) => c.id === category)!;
    for (let i = 1; i <= 3; i++) {
      const d = (0.15 + rand() * 0.85) * radiusKm;
      const a = rand() * Math.PI * 2;
      const lat = origin.lat + (d / 111) * Math.cos(a);
      const lng = origin.lng + (d / (111 * Math.cos((origin.lat * Math.PI) / 180))) * Math.sin(a);
      const dist = distanceKm(origin, { lat, lng });
      out.push({
        id: `demo/${category}/${i}`,
        name: `Demo ${cat.short} ${i}`,
        named: true,
        category,
        lat,
        lng,
        distanceKm: dist,
        etaMin: estimateMinutes(dist),
        address: "Demo listing — not a real business",
        openingHours: undefined,
        open247: false,
        source: "demo",
        verified: false,
        rating: null,
        osmUrl: "#",
      });
    }
  });
  return out.sort((a, b) => a.distanceKm - b.distanceKm);
}
