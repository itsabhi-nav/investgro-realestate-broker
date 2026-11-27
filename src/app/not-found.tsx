import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
export default function NotFound() {
  return (
    <section className="mx-auto grid min-h-[70vh] max-w-3xl content-center justify-items-start gap-6 px-6 pt-32">
      <h1 className="text-6xl md:text-8xl">This floor doesn’t exist.</h1>
      <p className="max-w-md text-lg text-ink-2">The page you wanted has moved or was never built. Let’s get you back to the lobby.</p>
      <Link href="/" className={buttonClass({ variant: "forest" })}>Back to home</Link>
    </section>
  );
}
