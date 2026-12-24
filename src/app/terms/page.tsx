import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { getPage } from "@/lib/store";

export const metadata: Metadata = { title: "Terms of Use", description: "Read the terms that apply when using the Investgro website and its services.", alternates: { canonical: "/terms" }, openGraph: { url: "/terms" } };

export const dynamic = "force-dynamic";

export default async function Page() {
  const page = await getPage("terms");
  return <LegalPage title={page.title} intro={page.intro} sections={page.sections} />;
}
