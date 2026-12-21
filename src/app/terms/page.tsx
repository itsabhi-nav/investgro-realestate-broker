import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { getPage } from "@/lib/store";

export const metadata: Metadata = { title: "Terms of Use", alternates: { canonical: "/terms" }, openGraph: { url: "/terms" } };

export const dynamic = "force-dynamic";

export default async function Page() {
  const page = await getPage("terms");
  return <LegalPage title={page.title} intro={page.intro} sections={page.sections} />;
}
