import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CATEGORIES, type CategoryId } from "./categories";
import { GEO_ERROR_TEXT, getCurrentPosition, type GeoError, type LatLng } from "./geo";
import { demoProviders, findProviders, reverseGeocode, searchPlaces, type Place, type Provider } from "./osm";

export type LocStatus = "idle" | "locating" | "located" | "error";
export type DataStatus = "idle" | "loading" | "ready" | "error";

interface FinderState {
  origin: LatLng | null;
  place: Place | null;
  accuracy: number | null;
  locSource: "gps" | "search" | null;
  locStatus: LocStatus;
  locError: string | null;
  categories: CategoryId[];
  radiusKm: number;
  open247Only: boolean;
  providers: Provider[];
  dataStatus: DataStatus;
  dataError: string | null;
  selectedId: string | null;
  searchResults: Place[];
  searching: boolean;
  locate: () => Promise<void>;
  search: (q: string) => Promise<void>;
  choosePlace: (p: Place) => void;
  setCategories: (c: CategoryId[]) => void;
  toggleCategory: (c: CategoryId) => void;
  setRadiusKm: (r: number) => void;
  setOpen247Only: (v: boolean) => void;
  select: (id: string | null) => void;
  /** Scroll to the finder, optionally pre-filtering and starting GPS. */
  openFinder: (opts?: { category?: CategoryId; locate?: boolean }) => void;
  retry: () => void;
  demoMode: boolean;
  useDemo: () => void;
}

const Ctx = createContext<FinderState | null>(null);

export function FinderProvider({ children }: { children: ReactNode }) {
  const [origin, setOrigin] = useState<LatLng | null>(null);
  const [place, setPlace] = useState<Place | null>(null);
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [locSource, setLocSource] = useState<"gps" | "search" | null>(null);
  const [locStatus, setLocStatus] = useState<LocStatus>("idle");
  const [locError, setLocError] = useState<string | null>(null);
  const [categories, setCategories] = useState<CategoryId[]>(CATEGORIES.map((c) => c.id));
  const [radiusKm, setRadiusKm] = useState(5);
  const [open247Only, setOpen247Only] = useState(false);
  const [providers, setProviders] = useState<Provider[]>([]);
  const [dataStatus, setDataStatus] = useState<DataStatus>("idle");
  const [dataError, setDataError] = useState<string | null>(null);
  const [selectedId, select] = useState<string | null>(null);
  const [searchResults, setSearchResults] = useState<Place[]>([]);
  const [searching, setSearching] = useState(false);
  const [nonce, setNonce] = useState(0);
  const [demoMode, setDemoMode] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  const locate = useCallback(async () => {
    setLocStatus("locating");
    setLocError(null);
    try {
      const pos = await getCurrentPosition();
      const p = { lat: pos.lat, lng: pos.lng };
      setOrigin(p);
      setAccuracy(pos.accuracy);
      setLocSource("gps");
      setLocStatus("located");
      setPlace({ ...p, label: `${p.lat.toFixed(4)}, ${p.lng.toFixed(4)}`, full: "" });
      reverseGeocode(p)
        .then(setPlace)
        .catch(() => {});
    } catch (e) {
      setLocStatus("error");
      setLocError(GEO_ERROR_TEXT[(e as GeoError) ?? "unavailable"] ?? GEO_ERROR_TEXT.unavailable);
    }
  }, []);

  const search = useCallback(async (q: string) => {
    if (!q.trim()) return;
    setSearching(true);
    try {
      const r = await searchPlaces(q.trim());
      setSearchResults(r);
      if (!r.length) setLocError(`No places found for “${q}”. Try a nearby landmark or area name.`);
      else setLocError(null);
    } catch {
      setLocError("Address search is unavailable right now. Please try again shortly.");
    } finally {
      setSearching(false);
    }
  }, []);

  const choosePlace = useCallback((p: Place) => {
    setOrigin({ lat: p.lat, lng: p.lng });
    setPlace(p);
    setAccuracy(null);
    setLocSource("search");
    setLocStatus("located");
    setLocError(null);
    setSearchResults([]);
  }, []);

  const toggleCategory = useCallback((c: CategoryId) => {
    setCategories((prev) =>
      prev.includes(c) ? (prev.length === 1 ? prev : prev.filter((x) => x !== c)) : [...prev, c],
    );
  }, []);

  const openFinder = useCallback(
    (opts?: { category?: CategoryId; locate?: boolean }) => {
      if (opts?.category) setCategories([opts.category]);
      document.getElementById("discover")?.scrollIntoView({ behavior: "smooth", block: "start" });
      if (opts?.locate) locate();
    },
    [locate],
  );

  // Fetch providers whenever location or filters change.
  useEffect(() => {
    if (!origin) return;
    if (demoMode) {
      setProviders(demoProviders(origin, categories, radiusKm));
      setDataStatus("ready");
      setDataError(null);
      return;
    }
    abortRef.current?.abort();
    const ac = new AbortController();
    abortRef.current = ac;
    setDataStatus("loading");
    setDataError(null);
    const t = setTimeout(() => {
      findProviders(origin, categories, radiusKm, ac.signal)
        .then((p) => {
          setProviders(p);
          setDataStatus("ready");
        })
        .catch(() => {
          if (ac.signal.aborted) return;
          setDataStatus("error");
          setDataError(
            "The public map data service didn’t respond. It’s often busy — please retry in a moment.",
          );
        });
    }, 350);
    return () => {
      clearTimeout(t);
      ac.abort();
    };
  }, [origin, categories, radiusKm, nonce, demoMode]);

  const visible = useMemo(
    () => (open247Only ? providers.filter((p) => p.open247) : providers),
    [providers, open247Only],
  );

  const value: FinderState = {
    origin,
    place,
    accuracy,
    locSource,
    locStatus,
    locError,
    categories,
    radiusKm,
    open247Only,
    providers: visible,
    dataStatus,
    dataError,
    selectedId,
    searchResults,
    searching,
    locate,
    search,
    choosePlace,
    setCategories,
    toggleCategory,
    setRadiusKm,
    setOpen247Only,
    select,
    openFinder,
    retry: () => {
      setDemoMode(false);
      setNonce((n) => n + 1);
    },
    demoMode,
    useDemo: () => setDemoMode(true),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useFinder() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useFinder must be used inside FinderProvider");
  return v;
}
