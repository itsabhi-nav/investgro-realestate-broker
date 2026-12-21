"use client";

import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMap, Marker } from "leaflet";
import "leaflet/dist/leaflet.css";
import { parseCoordsFromText, parsePlaceName } from "@/lib/map-link";

/**
 * Search-and-pick map for the property form.
 * Type in the search box, pick a suggestion (or click the map) — the pin is placed and
 * the latitude/longitude inputs (f-map_lat / f-map_lng) are filled automatically.
 * Uses free OpenStreetMap data (Nominatim + Photon), restricted to India. No API key.
 */

type Suggestion = { label: string; sub: string; lat: number; lng: number };

const inIndia = (lat: number, lng: number) => lat >= 6 && lat <= 38 && lng >= 68 && lng <= 98;

async function fetchSuggestions(q: string, signal?: AbortSignal): Promise<Suggestion[]> {
  const out: Suggestion[] = [];
  const seen = new Set<string>();
  const push = (s: Suggestion) => {
    if (!Number.isFinite(s.lat) || !Number.isFinite(s.lng) || !inIndia(s.lat, s.lng)) return;
    const key = `${s.label.toLowerCase()}|${Math.round(s.lat * 100) / 100},${Math.round(s.lng * 100) / 100}`;
    if (seen.has(key)) return;
    seen.add(key);
    out.push(s);
  };
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=6&countrycodes=in&q=${encodeURIComponent(q)}`, {
      headers: { Accept: "application/json" },
      signal,
    });
    const j = (await r.json()) as { lat: string; lon: string; display_name?: string; type?: string }[];
    for (const x of j) {
      const parts = (x.display_name || "").split(",").map((s) => s.trim()).filter(Boolean);
      push({ label: parts.slice(0, 2).join(", "), sub: parts.slice(2, 5).join(", "), lat: Number(x.lat), lng: Number(x.lon) });
    }
  } catch { /* suggestions are best-effort */ }
  try {
    const r = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=6&lang=en`, { signal });
    const j = (await r.json()) as { features?: { geometry?: { coordinates?: number[] }; properties?: Record<string, string | undefined> }[] };
    for (const f of j.features || []) {
      const c = f.geometry?.coordinates || [];
      const p = f.properties || {};
      const label = p.name || [p.street, p.district, p.city].filter(Boolean).join(", ");
      if (!label) continue;
      const sub = [p.city, p.state, p.country].filter(Boolean).join(", ");
      push({ label, sub, lat: Number(c[1]), lng: Number(c[0]) });
    }
  } catch { /* ignore */ }
  return out;
}

export function MapPinPicker({ lat, lng, query, areaQuery }: { lat: number | null; lng: number | null; query: string; areaQuery?: string }) {
  const elRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const markerRef = useRef<Marker | null>(null);
  const placePinRef = useRef<((la: number, lo: number, move?: boolean) => void) | null>(null);
  const suppressSearchRef = useRef(false);
  const firstRunRef = useRef(true);
  const [coordsText, setCoordsText] = useState(lat != null && lng != null ? `${lat}, ${lng}` : "");
  const [searchText, setSearchText] = useState(query);
  const [linkText, setLinkText] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [showList, setShowList] = useState(false);
  const [searching, setSearching] = useState(false);
  const [status, setStatus] = useState(
    lat != null && lng != null
      ? "Pin is set. Drag the pin or click the map again to adjust it."
      : "Search above and pick a result — or click the map to drop the pin. Coordinates are filled automatically."
  );

  function setInputs(la: number | null, lo: number | null) {
    const latInput = document.getElementById("f-map_lat") as HTMLInputElement | null;
    const lngInput = document.getElementById("f-map_lng") as HTMLInputElement | null;
    const fmt = (v: number) => String(Math.round(v * 1000000) / 1000000);
    if (latInput) latInput.value = la == null ? "" : fmt(la);
    if (lngInput) lngInput.value = lo == null ? "" : fmt(lo);
    setCoordsText(la == null || lo == null ? "" : `${fmt(la)}, ${fmt(lo)}`);
  }

  function applySuggestion(s: Suggestion) {
    suppressSearchRef.current = true;
    placePinRef.current?.(s.lat, s.lng, true);
    setInputs(s.lat, s.lng);
    setSearchText(s.label);
    setShowList(false);
    setStatus("Pin placed from the search result. Drag it to the exact tower if needed, then save.");
  }

  // Autocomplete: search as the admin types.
  useEffect(() => {
    if (firstRunRef.current) { firstRunRef.current = false; return; }
    if (suppressSearchRef.current) { suppressSearchRef.current = false; setSuggestions([]); setShowList(false); return; }
    const q = searchText.trim();
    if (q.length < 3) { setSuggestions([]); setSearching(false); return; }
    setSearching(true);
    const controller = new AbortController();
    const t = setTimeout(async () => {
      const results = await fetchSuggestions(q, controller.signal);
      if (controller.signal.aborted) return;
      setSuggestions(results);
      setShowList(true);
      setSearching(false);
      if (!results.length) setStatus("No matches found. Try the sector or locality name, or click the exact spot on the map.");
    }, 350);
    return () => { clearTimeout(t); controller.abort(); };
  }, [searchText]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !elRef.current || mapRef.current) return;
      const hasPin = lat != null && lng != null && Number.isFinite(lat) && Number.isFinite(lng);
      const map = L.map(elRef.current).setView(hasPin ? [lat, lng] : [28.61, 77.21], hasPin ? 15 : 11);
      mapRef.current = map;
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);

      const pinIcon = L.divIcon({
        className: "",
        html: '<div style="font-size:28px;line-height:1;text-align:center;filter:drop-shadow(0 2px 3px rgba(0,0,0,.45))">📍</div>',
        iconSize: [28, 32],
        iconAnchor: [14, 30],
      });
      const placePin = (la: number, lo: number, move = false) => {
        if (markerRef.current) markerRef.current.setLatLng([la, lo]);
        else {
          markerRef.current = L.marker([la, lo], { icon: pinIcon, draggable: true }).addTo(map)
            .on("dragend", () => {
              const p = markerRef.current!.getLatLng();
              setInputs(p.lat, p.lng);
              setStatus("Pin is set. Drag the pin or click the map again to adjust it.");
            });
        }
        if (move) map.setView([la, lo], Math.max(map.getZoom(), 14));
      };
      placePinRef.current = placePin;

      map.on("click", (e) => {
        placePin(e.latlng.lat, e.latlng.lng);
        setInputs(e.latlng.lat, e.latlng.lng);
        setStatus("Pin is set. Drag the pin or click the map again to adjust it.");
      });

      if (hasPin) {
        placePin(lat, lng);
      } else {
        // Auto-centre on the property address, then on its locality if needed.
        const tries = [query, areaQuery || ""].filter((q) => q.trim());
        for (const q of tries) {
          if (cancelled) return;
          const hits = await fetchSuggestions(q);
          if (!cancelled && hits[0]) {
            map.setView([hits[0].lat, hits[0].lng], 14);
            placePin(hits[0].lat, hits[0].lng);
            setStatus("Area located from the property address. Pick a suggestion above or click the exact spot to finalise the pin.");
            break;
          }
        }
      }
    })();
    return () => {
      cancelled = true;
      try { mapRef.current?.remove(); } catch { /* already gone */ }
      mapRef.current = null;
      markerRef.current = null;
      placePinRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [resolving, setResolving] = useState(false);

  async function applyLink() {
    const text = linkText.trim();
    if (!text || resolving) return;
    const place = (lat: number, lng: number, name?: string | null) => {
      placePinRef.current?.(lat, lng, true);
      setInputs(lat, lng);
      if (name) {
        suppressSearchRef.current = true;
        setSearchText(name);
        setSuggestions([]);
        setShowList(false);
      }
      setStatus("Pin placed from the Google Maps link. Drag to fine-tune if needed, then save.");
    };
    // Long links already contain the coordinates — use them instantly.
    const direct = parseCoordsFromText(text);
    if (direct) { place(direct.lat, direct.lng, parsePlaceName(text)); return; }
    // Short links (maps.app.goo.gl) need a server-side lookup — browsers cannot read their redirect.
    if (/^https?:\/\//i.test(text)) {
      setResolving(true);
      setStatus("Resolving link…");
      try {
        const csrf = (document.querySelector('input[name="_csrf"]') as HTMLInputElement | null)?.value || "";
        const body = new FormData();
        body.set("url", text);
        body.set("_csrf", csrf);
        const r = await fetch("/api/admin/resolve-map-link", { method: "POST", body });
        const j = (await r.json().catch(() => null)) as { lat?: number; lng?: number; name?: string | null } | null;
        if (r.ok && j && typeof j.lat === "number" && typeof j.lng === "number") { place(j.lat, j.lng, j.name); return; }
      } catch { /* fall through to guidance */ }
      finally { setResolving(false); }
    }
    setStatus("Could not read coordinates from that link. Paste the full Google Maps URL from the browser address bar (google.com/maps/place/…), or click the exact spot on the map.");
  }

  function clearPin() {
    try { markerRef.current?.remove(); } catch { /* ignore */ }
    markerRef.current = null;
    setInputs(null, null);
    setStatus("Pin removed. The public map will fall back to an address search until a new pin is placed.");
  }

  return (
    <div style={{ gridColumn: "1 / -1", marginTop: 6 }}>
      <label style={{ display: "block", marginBottom: 6 }}>
        <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#141310", marginBottom: 4 }}>Fastest — paste a Google Maps link</span>
        <span style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <input
            type="text"
            value={linkText}
            onChange={(e) => setLinkText(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); void applyLink(); } }}
            placeholder="Paste the Google Maps URL of the project here"
            style={{ flex: "1 1 280px", minHeight: 42, padding: "0 12px" }}
          />
          <button type="button" className="admin-btn admin-btn--primary" disabled={resolving} onClick={() => void applyLink()}>{resolving ? "Resolving…" : "Place pin from link"}</button>
        </span>
      </label>
      <p className="admin-help" style={{ margin: "0 0 10px" }}>Paste a full Google Maps URL or a short share link (maps.app.goo.gl) — coordinates are read from the link automatically. Or search below:</p>
      <div style={{ position: "relative", marginBottom: 10 }}>
        <input
          type="text"
          value={searchText}
          onChange={(e) => { setSearchText(e.target.value); setShowList(true); }}
          onFocus={() => setShowList(true)}
          onBlur={() => setTimeout(() => setShowList(false), 150)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              if (suggestions[0]) applySuggestion(suggestions[0]);
            }
            if (e.key === "Escape") setShowList(false);
          }}
          placeholder="Type a project, sector or locality — e.g. ACE Verde, Sector 150 Noida"
          style={{ width: "100%", minHeight: 42, padding: "0 12px" }}
        />
        {searching ? <span style={{ position: "absolute", right: 12, top: 12, fontSize: 13, color: "#6d6a63" }}>Searching…</span> : null}
        {showList && suggestions.length ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: "calc(100% + 4px)", maxHeight: 240, overflowY: "auto", background: "#fff", border: "1px solid #d8d3c8", borderRadius: 10, boxShadow: "0 12px 32px rgba(0,0,0,.16)", zIndex: 20 }}>
            {suggestions.map((s, i) => (
              <button
                key={`${s.label}-${s.lat}-${s.lng}-${i}`}
                type="button"
                onMouseDown={(e) => { e.preventDefault(); applySuggestion(s); }}
                style={{ display: "block", width: "100%", textAlign: "left", padding: "10px 12px", borderBottom: i < suggestions.length - 1 ? "1px solid #efece4" : "none", background: "none", cursor: "pointer" }}
              >
                <span style={{ display: "block", fontSize: 14, fontWeight: 600, color: "#141310" }}>{s.label}</span>
                {s.sub ? <span style={{ display: "block", fontSize: 12, color: "#6d6a63", marginTop: 1 }}>{s.sub}</span> : null}
              </button>
            ))}
          </div>
        ) : null}
      </div>
      <div ref={elRef} style={{ height: 300, width: "100%", border: "1px solid #d8d3c8", borderRadius: 12, overflow: "hidden", zIndex: 0 }} />
      <p className="admin-help" style={{ marginTop: 8 }}>
        {status}
        {coordsText ? <> Current pin: <strong>{coordsText}</strong></> : null}
      </p>
      <div style={{ marginTop: 4 }}>
        <button type="button" className="admin-btn" onClick={clearPin}>Remove pin</button>
      </div>
    </div>
  );
}
