import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export const cn = (...i: ClassValue[]) => twMerge(clsx(i));
export const inr = (n: number) => "₹ " + Math.round(n).toLocaleString("en-IN");
export function emi(loanLakh: number, ratePct: number, years: number) {
  const P = loanLakh * 1e5, i = ratePct / 1200, n = years * 12;
  const m = i ? (P * i * (1 + i) ** n) / ((1 + i) ** n - 1) : P / n;
  return { monthly: m, total: m * n, interest: m * n - P, principal: P };
}
