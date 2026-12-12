export interface LatLng {
  lat: number;
  lng: number;
}

const R = 6371; // km

export function distanceKm(a: LatLng, b: LatLng) {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/**
 * Rough drive-time estimate. Straight-line distance × 1.35 road factor
 * at an assumed 28 km/h average urban speed. Shown to users as an estimate only.
 */
export function estimateMinutes(km: number) {
  return Math.max(2, Math.round(((km * 1.35) / 28) * 60));
}

export const formatKm = (km: number) =>
  km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(km < 10 ? 1 : 0)} km`;

export type GeoError = "denied" | "unavailable" | "timeout" | "unsupported";

export function getCurrentPosition(): Promise<LatLng & { accuracy: number }> {
  return new Promise((resolve, reject) => {
    if (!("geolocation" in navigator)) return reject("unsupported" as GeoError);
    navigator.geolocation.getCurrentPosition(
      (p) =>
        resolve({
          lat: p.coords.latitude,
          lng: p.coords.longitude,
          accuracy: p.coords.accuracy,
        }),
      (err) => {
        const map: Record<number, GeoError> = {
          1: "denied",
          2: "unavailable",
          3: "timeout",
        };
        reject(map[err.code] ?? "unavailable");
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 },
    );
  });
}

export const GEO_ERROR_TEXT: Record<GeoError, string> = {
  denied:
    "Location access was blocked. Enter an address or landmark below, or allow location in your browser settings.",
  unavailable:
    "We couldn't get a GPS fix right now. Try again outdoors, or search by address or landmark.",
  timeout: "Locating took too long. Try again, or search by address or landmark.",
  unsupported:
    "Your browser doesn't support location. Search by address or landmark instead.",
};
