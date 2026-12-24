import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { getPage } from "@/lib/store";

export const metadata: Metadata = { title: "Cookie Policy", description: "Learn how Investgro uses cookies and similar technologies on this website.", alternates: { canonical: "/cookies" }, openGraph: { url: "/cookies" } };

export const dynamic = "force-dynamic";

export default async function Page() {
  const page = await getPage("cookies");
  return <LegalPage title={page.title} intro={page.intro} sections={page.sections} />;
}
