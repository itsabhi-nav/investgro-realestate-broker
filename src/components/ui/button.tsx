import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const button = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[14px] font-semibold transition-[background-color,color,border-color,transform,box-shadow] duration-300 ease-out-expo active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4",
  {
    variants: {
      variant: {
        forest: "bg-forest text-ivory hover:bg-forest-2 shadow-[0_8px_20px_-10px_rgb(15_44_37/0.6)]",
        bronze: "bg-bronze-2 text-ink hover:bg-[#e0c283]",
        line: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-ivory",
        glass: "border border-white/40 bg-white/10 text-white backdrop-blur-md hover:bg-white hover:text-ink",
        ghost: "text-ink hover:bg-ink/5",
      },
      size: { md: "h-12 px-7 text-[15px]", sm: "h-10 px-5 text-sm", lg: "h-14 px-9 text-base", icon: "size-11" },
    },
    defaultVariants: { variant: "forest", size: "md" },
  },
);
export interface ButtonProps extends React.ComponentProps<"button">, VariantProps<typeof button> { asChild?: boolean }
export function Button({ className, variant, size, asChild, ...p }: ButtonProps) {
  const C = asChild ? Slot : "button";
  return <C className={cn(button({ variant, size }), className)} {...p} />;
}
export const buttonClass = (o: VariantProps<typeof button> & { className?: string } = {}) => cn(button({ variant: o.variant, size: o.size }), o.className);
