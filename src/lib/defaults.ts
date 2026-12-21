// Default (static fallback) content: exactly what the site shows today.
// DB (site_settings / pages) overrides these; seed.mts copies them into D1.

export interface SiteSettings {
  name: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  hours: string;
}

export const SITE_DEFAULT: SiteSettings = {
  name: "Investgro",
  email: "Investgro.in@gmail.com",
  phone: "+91 93551 59441",
  whatsapp: "919355159441",
  address: "Your office address, City, State, PIN",
  hours: "Monday to Saturday, 10:00 to 19:00",
};

export interface MetaSettings {
  pixelId: string;
  gtmId: string;
}

export const META_DEFAULT: MetaSettings = {
  pixelId: "1713517113502352",
  gtmId: "",
};

export interface HomeContent {
  heroBadge: string;
  heroTitle: string;
  heroSub: string;
  whyPoints: { title: string; text: string }[];
  faqItems: [string, string][];
  ctaTitle: string;
  ctaText: string;
}

export const HOME_DEFAULT: HomeContent = {
  heroBadge: "Noida · Greater Noida · Ghaziabad · Mohali",
  heroTitle: "Premium residential properties across India.",
  heroSub: "Explore apartments and residences by city, developer and budget. Compare prices, amenities, possession timelines and RERA details.",
  whyPoints: [
    { title: "Honest guidance", text: "What a project really is, and what to ask before you commit." },
    { title: "A shortlist that fits", text: "City, developer, type and budget, narrowed with you." },
    { title: "Visits arranged", text: "Site visits, calls or video walkthroughs, at your time." },
    { title: "Support to the keys", text: "Loan, paperwork and registration with one contact." },
  ],
  faqItems: [
    ["Is there a fee to use Investgro?", "Browsing and advice are free. Talk to us for details on how we work with each developer."],
    ["Can I visit a project before deciding?", "Yes. Choose a day and time on any property page and we will arrange the visit."],
    ["Which documents should I check?", "Ask for the RERA registration, title documents, approvals and the agreement draft. We can help you review them."],
    ["Can you help with a home loan?", "We can introduce you to banks and help you compare offers. Use the loan calculator to plan your instalment."],
  ],
  ctaTitle: "Speak to an advisor about your next home.",
  ctaText: "Tell us the city and your budget. We will come back with options that fit.",
};

export interface LegalSection {
  h: string;
  p: string[];
}

export interface PageContent {
  title: string;
  intro: string;
  sections: LegalSection[];
}

export interface AboutContent {
  heroTitle: string;
  heroText: string;
  lead: string;
  para: string;
  steps: { title: string; text: string }[];
}

export const ABOUT_DEFAULT: AboutContent = {
  heroTitle: "We help you choose with confidence",
  heroText: "How we help you choose a home with confidence.",
  lead: "A home is the biggest decision most families make. We make it clearer.",
  para: "We bring together residences from India’s leading developers and give you straight answers about each one, from the neighbourhood to the paperwork.",
  steps: [
    { title: "Listen", text: "You tell us the city, budget and the life you want." },
    { title: "Shortlist", text: "We narrow the field to projects that genuinely fit." },
    { title: "Visit", text: "We arrange site visits and answer the hard questions." },
    { title: "Complete", text: "Loan help, paperwork and registration, with one contact." },
  ],
};

export const PAGE_DEFAULTS: Record<string, PageContent> = {
  "privacy-policy": {
    title: "Privacy Policy",
    intro:
      'Effective date: 5 December 2026. This Privacy Policy explains how InvestGro ("we", "us", "our") collects, uses, shares and protects the personal information you give us when you enquire about a real estate project through our advertisements, forms, WhatsApp, phone or social media pages, including our Facebook page InvestGro and Instagram account @investgro.in.',
    sections: [
      { h: "1. Who we are", p: ["InvestGro is a real estate advisory and marketing firm that helps home buyers and investors with residential projects in Noida and the National Capital Region.", "Email: Investgro.in@gmail.com. Phone and WhatsApp: +91 93551 59441."] },
      { h: "2. Information we collect", p: ["Contact details: your name, phone number and email address.", "Enquiry details: the type of home you are interested in, your budget, purchase timeline, purpose of purchase, preferred contact time and any other answers you give in our forms.", "Communication records: messages and call notes when you contact us or we contact you.", "Technical information: limited data shared by advertising platforms such as Meta and Google, for example the ad or campaign you responded to.", "We do not ask for, and you should not send us, bank account numbers, card details, passwords or government ID numbers through our ads or forms."] },
      { h: "3. How we use your information", p: ["To respond to your enquiry and share project details, price lists, floor plans and offers you asked for.", "To contact you by phone, WhatsApp, SMS or email about the project you enquired about and similar projects.", "To arrange site visits and help with the expression of interest (EOI) or booking process if you choose to proceed.", "To improve our advertising and marketing services.", "To meet legal and regulatory requirements."] },
      { h: "4. Sharing your information", p: ["We do not sell your personal information. We may share it only with the developer of the project you enquired about and their authorised sales team, so they can assist you; service providers who help us operate, such as CRM, messaging, telephony and marketing agencies, who must keep your information confidential; and government authorities or regulators when required by law."] },
      { h: "5. Data retention", p: ["We keep your information only as long as needed for the purposes above, or as required by law. You can ask us to delete it at any time."] },
      { h: "6. Your rights", p: ["Under applicable Indian law, including the Digital Personal Data Protection Act, 2023, you may ask us to access, correct or delete your personal information, or withdraw your consent to being contacted. To do so, email Investgro.in@gmail.com or WhatsApp +91 93551 59441. We will respond within a reasonable time."] },
      { h: "7. Security", p: ["We take reasonable steps to protect your information from unauthorised access, loss or misuse. No method of transmission or storage is fully secure, but we work to keep your data safe."] },
      { h: "8. Third-party platforms", p: ["When you interact with our ads or forms on Facebook, Instagram, WhatsApp or Google, those platforms also process your data under their own privacy policies.", "Our website uses Meta Pixel to measure page visits and advertising results. Meta may use cookies and similar technologies to receive information about activity on this website."] },
      { h: "9. Changes to this policy", p: ["We may update this policy from time to time. The latest version will always be available at this link with its effective date."] },
      { h: "10. Contact", p: ["InvestGro. Email: Investgro.in@gmail.com. Phone and WhatsApp: +91 93551 59441."] },
    ],
  },
  terms: {
    title: "Terms of Use",
    intro: "By using this website you agree to these terms. Investgro provides property information and advisory services.",
    sections: [
      { h: "Information on this site", p: ["Project details, images, prices and availability are indicative, can change without notice and do not form an offer or contract.", "Developer and project names, logos and trademarks belong to their respective owners."] },
      { h: "Verify before you book", p: ["Please check the RERA registration, title documents, approvals and the agreement with the developer before making any payment. We can help you review them."] },
      { h: "Our role", p: ["Investgro is an advisory service. Any purchase is a contract between you and the developer or seller."] },
      { h: "Use of the website", p: ["You agree not to misuse the site, attempt to disrupt it, or submit false information."] },
      { h: "Liability", p: ["We take care to keep the information accurate, but we cannot guarantee it is complete or current. To the extent permitted by law, we are not liable for decisions made only on the basis of this website."] },
      { h: "Governing law", p: ["These terms are governed by the laws of India."] },
    ],
  },
  cookies: {
    title: "Cookie Policy",
    intro: "This website keeps small pieces of information in your browser to work properly.",
    sections: [
      { h: "What is stored", p: ["Your saved properties, your compare selection and recently viewed projects are stored in your browser’s local storage. They never leave your device unless you send an enquiry.", "Essential cookies may be used to keep the site secure and working."] },
      { h: "Advertising and analytics", p: ["We use Meta Pixel to measure visits and advertising results. Meta may use cookies and similar technologies to receive information about your activity on this website. Meta processes that information under its own privacy policy."] },
      { h: "Your choices", p: ["You can clear this information at any time from your browser settings. Saved properties and compare selections will then reset."] },
    ],
  },
};
