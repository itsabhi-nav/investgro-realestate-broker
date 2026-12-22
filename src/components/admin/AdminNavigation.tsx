"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Item = { href: string; label: string };

export function AdminNavigation({ username, csrf, items }: { username: string; csrf: string; items: Item[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return <nav className="admin-nav" aria-label="Admin navigation">
    <div className="admin-nav-top">
      <div className="admin-brand">INVESTGRO<small>Admin panel · {username}</small></div>
      <button type="button" className="admin-menu-toggle" aria-expanded={open} aria-controls="admin-menu" onClick={() => setOpen(!open)}>{open ? "Close ✕" : "Menu ☰"}</button>
    </div>
    <div id="admin-menu" className={`admin-nav-links${open ? " is-open" : ""}`}>
      {items.map(({ href, label }) => <Link key={href} href={href} aria-current={pathname === href || (href !== "/admin" && pathname.startsWith(`${href}/`)) ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
      <a href="/" target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>View website ↗</a>
      <form action="/api/admin/logout" method="post"><input type="hidden" name="_csrf" value={csrf} /><button type="submit">Log out</button></form>
    </div>
  </nav>;
}
