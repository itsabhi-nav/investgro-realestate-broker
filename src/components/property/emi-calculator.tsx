"use client";
import { useEffect, useState } from "react";
import * as Slider from "@radix-ui/react-slider";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { emi, inr } from "@/lib/utils";

function Num({ value }: { value: number }) {
  const mv = useMotionValue(value);
  const sp = useSpring(mv, { stiffness: 140, damping: 24 });
  const out = useTransform(sp, (v) => inr(v));
  useEffect(() => { mv.set(value); }, [value, mv]);
  return <motion.span>{out}</motion.span>;
}

function Row({ label, value, display, min, max, step, onChange }: { label: string; value: number; display: string; min: number; max: number; step: number; onChange: (v: number) => void }) {
  return (
    <div className="grid gap-2">
      <div className="flex items-baseline justify-between"><span className="text-sm font-semibold text-ivory/80">{label}</span><output className="text-lg font-semibold tabular-nums">{display}</output></div>
      <Slider.Root className="relative flex h-8 w-full touch-none select-none items-center text-white" value={[value]} min={min} max={max} step={step} onValueChange={([v]) => onChange(v)} aria-label={label}>
        <Slider.Track className="slider-track"><Slider.Range className="slider-range" /></Slider.Track>
        <Slider.Thumb className="slider-thumb" aria-label={label} />
      </Slider.Root>
    </div>
  );
}

export function EmiCalculator({ defaultLoan = 100 }: { defaultLoan?: number }) {
  const [loan, setLoan] = useState(defaultLoan);
  const [rate, setRate] = useState(8.5);
  const [yrs, setYrs] = useState(20);
  const r = emi(loan, rate, yrs);
  const share = r.principal / r.total;
  const C = 2 * Math.PI * 70;
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="grid gap-7">
        <Row label="Loan amount" value={loan} display={inr(loan * 1e5)} min={10} max={1000} step={5} onChange={setLoan} />
        <Row label="Interest rate per year" value={rate} display={`${rate.toFixed(2)}%`} min={6} max={14} step={0.05} onChange={setRate} />
        <Row label="Tenure" value={yrs} display={`${yrs} years`} min={5} max={30} step={1} onChange={setYrs} />
      </div>
      <div className="order-first grid grid-cols-[auto_1fr] items-center gap-5 sm:gap-8 lg:order-none" aria-live="polite">
        <svg viewBox="0 0 180 180" className="mx-auto size-24 -rotate-90 sm:size-36" role="img" aria-label={`Principal ${Math.round(share * 100)} percent, interest ${Math.round((1 - share) * 100)} percent`}>
          <circle cx="90" cy="90" r="70" fill="none" stroke="rgb(255 255 255 / 0.18)" strokeWidth="16" />
          <motion.circle cx="90" cy="90" r="70" fill="none" stroke="var(--color-bronze-2)" strokeWidth="16" strokeLinecap="butt" strokeDasharray={C} animate={{ strokeDashoffset: C * (1 - share) }} transition={{ type: "spring", stiffness: 90, damping: 20 }} />
        </svg>
        <div className="grid gap-5">
          <div><p className="text-sm text-ivory/70">Monthly instalment</p><p className="font-display text-3xl tabular-nums sm:text-5xl"><Num value={r.monthly} /></p></div>
          <dl className="grid grid-cols-1 gap-3 text-sm"><div><dt className="text-ivory/70">Total interest</dt><dd className="font-display text-lg tabular-nums md:text-xl"><Num value={r.interest} /></dd></div><div><dt className="text-ivory/70">Total payable</dt><dd className="font-display text-lg tabular-nums md:text-xl"><Num value={r.total} /></dd></div></dl>
        </div>
      </div>
    </div>
  );
}
