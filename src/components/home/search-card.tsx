"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "@/components/ui/icons";
import { useSiteData } from "@/components/site/site-data";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/field";
import { cn } from "@/lib/utils";

export function SearchCard() {
  const { cities: CITIES, builders: BUILDERS, types: TYPES } = useSiteData();
  const router = useRouter();
  const [city, setCity] = useState("");
  const [q, setQ] = useState("");
  const [builder, setBuilder] = useState("");
  const [type, setType] = useState("");
  const go = (e: React.FormEvent) => {
    e.preventDefault();
    const u = new URLSearchParams(); if (q) u.set("q", q); if (city) u.set("city", city); if (builder) u.set("builder", builder); if (type) u.set("type", type);
    router.push(`/properties${u.size ? `?${u}` : ""}`);
  };
  return (
    <form onSubmit={go} role="search" aria-label="Search properties" className="relative z-20 rounded-[18px] border-t-[3px] border-bronze-2 bg-white p-4 card-shadow-lg md:p-6">
      <div className="mb-4 hidden flex-wrap gap-2 md:flex" role="radiogroup" aria-label="City">
        {["", ...CITIES.map((c) => c.name)].map((c) => (
          <button key={c || "all"} type="button" role="radio" aria-checked={city === c} onClick={() => setCity(c)}
            className={cn("h-10 shrink-0 rounded-[8px] border px-4 text-sm font-semibold transition-colors", city === c ? "border-forest bg-forest text-ivory" : "border-line bg-ivory hover:border-ink/40")}>{c || "All cities"}</button>
        ))}
      </div>
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_auto]">
        <label className="md:hidden"><span className="sr-only">City</span><Select value={city} onChange={(e) => setCity(e.target.value)}><option value="">All cities</option>{CITIES.map((c) => <option key={c.name}>{c.name}</option>)}</Select></label>
        <label className="relative block"><span className="sr-only">Project or locality</span><Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search project or locality" className="h-12 w-full rounded-[10px] border border-line bg-white pl-11 pr-4 text-[15px] outline-none placeholder:text-muted/80 focus-visible:border-forest focus-visible:ring-4 focus-visible:ring-forest/10" /></label>
        <label className="hidden md:block"><span className="sr-only">Developer</span><Select value={builder} onChange={(e) => setBuilder(e.target.value)}><option value="">All developers</option>{BUILDERS.map((b) => <option key={b}>{b}</option>)}</Select></label>
        <label className="hidden md:block"><span className="sr-only">Property type</span><Select value={type} onChange={(e) => setType(e.target.value)}><option value="">Any type</option>{TYPES.map((t) => <option key={t}>{t}</option>)}</Select></label>
        <Button type="submit" variant="forest" className="h-12 lg:px-10">Search</Button>
      </div>
    </form>
  );
}
