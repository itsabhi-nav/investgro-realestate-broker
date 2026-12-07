import Image from "next/image";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return <Image src="/icon.png" alt="" width={48} height={48} className={cn("size-8 rounded-md bg-white object-contain", className)} />;
}
export function Logo({ className, tone = "auto" }: { className?: string; tone?: "auto" | "light" }) {
  void tone;
  return (
    <span className={cn("inline-flex items-center rounded-md bg-white p-1", className)}>
      <Image src="/investgro-logo.webp" alt="Investgro" width={700} height={405} className="h-11 w-auto object-contain md:h-12" priority />
    </span>
  );
}
