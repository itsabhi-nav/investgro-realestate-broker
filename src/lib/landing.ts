import { getListing, fmtPrice, type Listing } from "./data";

/**
 * Everything a landing page needs to render. Today it is derived from the property.
 * Later the admin panel can store one of these per campaign and override any field.
 */
export type LandingConfig = {
  slug: string;
  badge: string;
  headline: string;
  sub: string;
  ctaLabel: string;
  formTitle: string;
  formText: string;
  highlights: { title: string; text: string }[];
  trust: string[];
  why: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  faq: (readonly [string, string])[];
};

export function getLanding(slug: string): { l: Listing; c: LandingConfig } | null {
  const l = getListing(slug);
  if (!l) return null;
  const am = l.amenities.slice(0, 3).join(", ");
  return {
    l,
    c: {
      slug,
      badge: l.featured ? "Featured residence" : `${l.type} in ${l.city}`,
      headline: `${l.name}, ${l.locality}`,
      sub: l.blurb,
      ctaLabel: "Get price and floor plans",
      formTitle: "Get the price list",
      formText: "Share your number. An advisor will call you with prices, floor plans and offers.",
      highlights: [
        { title: `${l.locality}, ${l.city}`, text: "A well-connected address in the city." },
        { title: `By ${l.builder}`, text: "A known developer. Ask us about track record and approvals." },
        { title: l.type, text: `Starting ${fmtPrice(l.price).toLowerCase()}.` },
        { title: `${l.amenities.length} amenities`, text: am + " and more." },
      ],
      trust: ["Free expert advice", "Site visits arranged", "RERA and document help", "Home loan assistance"],
      why: [
        { title: "Know before you go", text: "Get the price list and plans first, so a site visit is time well spent." },
        { title: "Compare with confidence", text: "We show you how this project stacks up against others in " + l.city + "." },
        { title: "Paperwork handled", text: "From RERA checks to the agreement, our advisors guide every step." },
      ],
      steps: [
        { title: "Share your number", text: "Takes ten seconds. No spam." },
        { title: "Advisor calls you", text: "Prices, plans and current offers, explained clearly." },
        { title: "Visit the project", text: "We book a site visit at a time that suits you." },
      ],
      faq: [
        ["How do I get the price and floor plans?", "Share your number above. An advisor will send the latest price list and floor plans."],
        [`Can I visit ${l.name} before deciding?`, "Yes. Request a site visit and we will confirm a time with you."],
        ["What should I verify before booking?", "Ask for the RERA number, title documents, approvals and the draft agreement. We can walk you through them."],
        ["Is there a fee for your advice?", "No. Advice and site visits are free."],
      ] as const,
    },
  };
}
