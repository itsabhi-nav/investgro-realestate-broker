import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { getPage } from "@/lib/store";

export const metadata: Metadata = { title: "Privacy Policy", description: "Learn how Investgro collects, uses and protects personal information.", alternates: { canonical: "/privacy-policy" }, openGraph: { url: "/privacy-policy" } };

export const dynamic = "force-dynamic";

export default async function Page() {
  const page = await getPage("privacy-policy");
  return <LegalPage title={page.title} intro={page.intro} sections={page.sections} />;
}
