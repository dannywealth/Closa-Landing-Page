import {
  Wrench,
  Truck,
  Hospital,
  Ambulance,
  Fuel,
  Disc3,
  Pill,
  type LucideIcon,
} from "lucide-react";
import { photo } from "./images";

export type CategoryId =
  | "mechanic"
  | "towing"
  | "hospital"
  | "ambulance"
  | "fuel"
  | "tyre"
  | "pharmacy";

export interface Category {
  id: CategoryId;
  label: string;
  short: string;
  description: string;
  icon: LucideIcon;
  image: string;
  emergency?: boolean;
  /** Overpass QL selectors (without the `(around:...)` filter, added at query time). */
  osm: string[];
}

export const CATEGORIES: Category[] = [
  {
    id: "mechanic",
    label: "Mechanics",
    short: "Mechanic",
    description:
      "Find nearby mechanics for vehicle repairs, engine problems, battery issues and roadside breakdowns.",
    icon: Wrench,
    image: photo("photo-1625047509248-ec889cbff17f"),
    osm: ['nwr["shop"="car_repair"]', 'nwr["craft"="mechanic"]'],
  },
  {
    id: "towing",
    label: "Towing Services",
    short: "Towing",
    description: "Request towing assistance for broken-down or damaged vehicles.",
    icon: Truck,
    image: photo("photo-1730514784243-f0e7f09c9f50"),
    osm: [
      'nwr["service:vehicle:towing"="yes"]',
      'nwr["name"~"tow(ing)?|recovery",i]["shop"]',
      'nwr["name"~"towing|tow truck|recovery service",i]["office"]',
    ],
  },
  {
    id: "hospital",
    label: "Hospitals & Clinics",
    short: "Hospital",
    description:
      "Discover nearby hospitals, clinics and emergency medical facilities.",
    icon: Hospital,
    image: photo("photo-1519494026892-80bbd2d6fd0d"),
    emergency: true,
    osm: ['nwr["amenity"="hospital"]', 'nwr["amenity"="clinic"]', 'nwr["healthcare"="hospital"]'],
  },
  {
    id: "ambulance",
    label: "Ambulance Services",
    short: "Ambulance",
    description: "Find available ambulance providers for urgent medical assistance.",
    icon: Ambulance,
    image: photo("photo-1619025873875-59dfdd2bbbd6"),
    emergency: true,
    osm: ['nwr["emergency"="ambulance_station"]', 'nwr["amenity"="ambulance_station"]'],
  },
  {
    id: "fuel",
    label: "Fuel & Battery Delivery",
    short: "Fuel & battery",
    description:
      "Request fuel delivery, battery replacement and jump-start services.",
    icon: Fuel,
    image: photo("photo-1693718641851-fd3ac0b7af4e"),
    osm: ['nwr["amenity"="fuel"]', 'nwr["shop"="car_parts"]'],
  },
  {
    id: "tyre",
    label: "Tyre & Auto Electrical",
    short: "Tyre & electrical",
    description:
      "Find tyre repair specialists, vulcanisers and auto electricians.",
    icon: Disc3,
    image: photo("photo-1727893119356-1702fe921cf9"),
    osm: [
      'nwr["shop"="tyres"]',
      'nwr["name"~"vulcani[sz]|tyre|tire",i]',
      'nwr["name"~"auto ?electric",i]',
    ],
  },
  {
    id: "pharmacy",
    label: "Pharmacies",
    short: "Pharmacy",
    description: "Locate pharmacies and chemists close to you.",
    icon: Pill,
    image: photo("photo-1519494026892-80bbd2d6fd0d"),
    osm: ['nwr["amenity"="pharmacy"]', 'nwr["healthcare"="pharmacy"]'],
  },
];

/** The six headline services shown as cards (pharmacies live in the finder filters). */
export const SERVICE_CARDS = CATEGORIES.filter((c) => c.id !== "pharmacy");

export const byId = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)!;
