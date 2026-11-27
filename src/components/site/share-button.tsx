"use client";
import { Share2 } from "@/components/ui/icons";
import { toast } from "sonner";

export function ShareButton({ title }: { title: string }) {
  const share = async () => {
    const url = location.href;
    try { if (navigator.share) { await navigator.share({ title, url }); return; } await navigator.clipboard.writeText(url); toast("Link copied"); }
    catch { /* dismissed */ }
  };
  return <button type="button" onClick={share} aria-label={`Share ${title}`} className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-semibold transition-colors hover:border-ink"><Share2 className="size-[18px]" /><span className="hidden sm:inline">Share</span></button>;
}
