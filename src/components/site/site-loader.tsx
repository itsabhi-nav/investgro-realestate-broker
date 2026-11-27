"use client";

import { useEffect, useState } from "react";

export function SiteLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setTimeout(() => setVisible(false), 180);
    };
    const timer = setTimeout(finish, 1800);
    if (document.readyState === "complete") {
      setTimeout(finish, 320);
    } else {
      window.addEventListener("load", finish, { once: true });
    }
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", finish);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Loading Investgro"
      className="loader-screen fixed inset-0 z-[9999] grid place-items-center bg-forest text-ivory"
    >
      <div className="grid justify-items-center gap-5">
        <div className="loader-mark grid size-16 place-items-center rounded-[18px] border border-bronze-2/40 bg-white/5">
          <span className="font-cond text-[42px] font-semibold leading-none text-bronze-2">I</span>
        </div>
        <div className="grid justify-items-center gap-2">
          <p className="text-[16px] font-bold tracking-[0.22em]">INVESTGRO</p>
          <div className="loader-track h-[3px] w-28 overflow-hidden rounded-full bg-white/15">
            <div className="loader-track-bar h-full w-1/2 rounded-full bg-bronze-2" />
          </div>
        </div>
        <span className="sr-only">Loading</span>
      </div>
    </div>
  );
}
