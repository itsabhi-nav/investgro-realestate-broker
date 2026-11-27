import type { Metadata } from "next";
import { SITE } from "@/lib/data";
import { LegalPage } from "@/components/site/legal-page";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" }, openGraph: { url: "/privacy" } };
// Starter text. Have it reviewed by your legal advisor before launch.
export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" intro={`${SITE.name} respects your privacy. This page explains what we collect when you use this website and how we use it.`} sections={[
      { h: "What we collect", p: ["When you send an enquiry, request a call back or book a visit, we collect your name, mobile number, email address (if you give it), the property you asked about and any message you write.", "We also keep a few preferences in your browser, such as properties you saved or compared. These stay on your device."] },
      { h: "How we use it", p: ["We use your details to respond to your request, share the information you asked for and arrange site visits or calls.", "With your request, we may share your details with the developer or a partner so they can help you with the property you enquired about."] },
      { h: "What we do not do", p: ["We do not sell your personal information, and we do not use it for unrelated marketing."] },
      { h: "Your choices", p: [`You can ask us to correct or delete your details at any time by writing to ${SITE.email}.`] },
      { h: "Contact", p: [`Questions about this policy can be sent to ${SITE.email}.`] },
    ]} />
  );
}
