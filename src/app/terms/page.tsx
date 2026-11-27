import type { Metadata } from "next";
import { SITE } from "@/lib/data";
import { LegalPage } from "@/components/site/legal-page";

export const metadata: Metadata = { title: "Terms of Use", alternates: { canonical: "/terms" }, openGraph: { url: "/terms" } };
// Starter text. Have it reviewed by your legal advisor before launch.
export default function Terms() {
  return (
    <LegalPage title="Terms of Use" intro={`By using this website you agree to these terms. ${SITE.name} provides property information and advisory services.`} sections={[
      { h: "Information on this site", p: ["Project details, images, prices and availability are indicative, can change without notice and do not form an offer or contract.", "Developer and project names, logos and trademarks belong to their respective owners."] },
      { h: "Verify before you book", p: ["Please check the RERA registration, title documents, approvals and the agreement with the developer before making any payment. We can help you review them."] },
      { h: "Our role", p: [`${SITE.name} is an advisory service. Any purchase is a contract between you and the developer or seller.`] },
      { h: "Use of the website", p: ["You agree not to misuse the site, attempt to disrupt it, or submit false information."] },
      { h: "Liability", p: ["We take care to keep the information accurate, but we cannot guarantee it is complete or current. To the extent permitted by law, we are not liable for decisions made only on the basis of this website."] },
      { h: "Governing law", p: ["These terms are governed by the laws of India."] },
    ]} />
  );
}
