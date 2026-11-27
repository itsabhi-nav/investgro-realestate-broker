import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";

export const metadata: Metadata = { title: "Cookie Policy", alternates: { canonical: "/cookies" }, openGraph: { url: "/cookies" } };
// Starter text. Update it if you add analytics or advertising tags.
export default function Cookies() {
  return (
    <LegalPage title="Cookie Policy" intro="This website keeps small pieces of information in your browser to work properly." sections={[
      { h: "What is stored", p: ["Your saved properties, your compare selection and recently viewed projects are stored in your browser’s local storage. They never leave your device unless you send an enquiry.", "Essential cookies may be used to keep the site secure and working."] },
      { h: "Analytics", p: ["If analytics is switched on, it helps us understand which pages are useful, for example how many people call or message us. It does not identify you personally."] },
      { h: "Your choices", p: ["You can clear this information at any time from your browser settings. Saved properties and compare selections will then reset."] },
    ]} />
  );
}
