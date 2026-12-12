/**
 * Prototype storage for assistance requests and partner sign-ups.
 * Nothing here is transmitted to providers: it is kept in this browser
 * only, until a real backend (e.g. Supabase) is connected.
 */

export interface AssistanceRequest {
  id: string;
  providerId: string;
  providerName: string;
  category: string;
  issue: string;
  name: string;
  phone: string;
  location: { lat: number; lng: number; label: string };
  createdAt: string;
  status: "saved-locally";
}

export interface PartnerLead {
  id: string;
  business: string;
  type: string;
  city: string;
  contact: string;
  createdAt: string;
}

const read = <T,>(k: string): T[] => {
  try {
    return JSON.parse(localStorage.getItem(k) || "[]");
  } catch {
    return [];
  }
};
const write = <T,>(k: string, v: T[]) => localStorage.setItem(k, JSON.stringify(v));

export const backendConnected = Boolean(import.meta.env.VITE_SUPABASE_URL);

export function saveRequest(r: Omit<AssistanceRequest, "id" | "createdAt" | "status">) {
  const item: AssistanceRequest = {
    ...r,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: "saved-locally",
  };
  write("closa.requests", [item, ...read<AssistanceRequest>("closa.requests")]);
  return item;
}

export function savePartnerLead(l: Omit<PartnerLead, "id" | "createdAt">) {
  const item: PartnerLead = { ...l, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
  write("closa.partners", [item, ...read<PartnerLead>("closa.partners")]);
  return item;
}
