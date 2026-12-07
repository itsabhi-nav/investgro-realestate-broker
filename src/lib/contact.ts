import { SITE } from "./data";

export const telHref = `tel:${SITE.phone.replace(/\s/g, "")}`;
export const waLink = (text = "Hi, I would like to know more about your properties.") => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
export const waForProperty = (name: string) => waLink(`Hi, I am interested in ${name}. Please share the price and details.`);
export function enquiryWhatsAppLink(fields: Record<string, string | undefined>) {
  const lines = Object.entries(fields).filter(([, value]) => value?.trim()).map(([label, value]) => `${label}: ${value!.trim()}`);
  return waLink(["Hello, I would like to enquire about a property.", ...lines].join("\n"));
}

/** Lightweight analytics hook: pushes to GTM/GA dataLayer when present. */
export function track(event: string, data: Record<string, unknown> = {}) {
  try { (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event, ...data }); } catch {}
  if (event === "whatsapp_enquiry") window.fbq?.("trackCustom", "WhatsAppEnquiryStarted");
}
