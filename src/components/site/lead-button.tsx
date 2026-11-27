"use client";
import { Button, type ButtonProps } from "@/components/ui/button";
import { useLead } from "./lead";
import type { LeadKind } from "@/components/property/enquiry-form";

export function LeadButton({ kind, property, children, ...p }: { kind: LeadKind; property?: string; children: React.ReactNode } & Omit<ButtonProps, "onClick">) {
  const lead = useLead();
  return <Button type="button" onClick={() => lead.open(kind, property)} {...p}>{children}</Button>;
}
