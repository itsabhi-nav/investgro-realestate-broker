import * as React from "react";
import { cn } from "@/lib/utils";

const base = "w-full rounded-[8px] border border-line bg-white px-4 text-[15px] text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-muted/80 hover:border-ink/40 focus-visible:border-forest focus-visible:ring-4 focus-visible:ring-forest/10 aria-[invalid=true]:border-red-600";
export function Input({ className, ...p }: React.ComponentProps<"input">) { return <input className={cn(base, "h-12", className)} {...p} />; }
export function Textarea({ className, ...p }: React.ComponentProps<"textarea">) { return <textarea className={cn(base, "min-h-28 py-3", className)} {...p} />; }
export function Select({ className, children, ...p }: React.ComponentProps<"select">) {
  return (
    <div className="relative">
      <select className={cn(base, "h-12 appearance-none pr-10", className)} {...p}>{children}</select>
      <svg aria-hidden className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-ink-2" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m3 6 5 5 5-5" /></svg>
    </div>
  );
}
export function Field({ label, error, children, className }: { label: string; error?: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={cn("grid gap-1.5", className)}>
      <span className="text-[13px] font-semibold text-ink-2">{label}</span>
      {children}
      {error ? <span role="alert" className="text-[13px] text-red-700">{error}</span> : null}
    </label>
  );
}
