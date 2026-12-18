import type { L10n } from "./i18n";

/**
 * SRS `settings` collection (FR-34). Empty strings = not yet supplied by the client;
 * the UI shows "To be provided" instead of inventing details.
 * shortcut: static values, replace with a settings fetch once the backend exists.
 */
export const settings = {
  phone: "0321 6809475",
  whatsapp: "923216809475", // digits only with country code
  email: "info.nutramedtibb@gmail.com",
  address: {
    en: "House No. 19-B, Ground Floor, Street No. 13 East, opposite Karbala Road, Model Town B, Bahawalpur",
    ur: "مکان نمبر 19-بی، گراؤنڈ فلور، گلی نمبر 13 ایسٹ، بالمقابل کربلا روڈ، ماڈل ٹاؤن بی، بہاولپور",
  } as L10n,
  // Keyless Google Maps embed of the verified address.
  mapUrl: "https://www.google.com/maps?q=Model+Town+B,+Karbala+Road,+Bahawalpur,+Punjab,+Pakistan&output=embed",
  socials: {
    linkedin: "https://www.linkedin.com/in/dr-aymen-owais-naturopath-894a04a0/",
    researchgate: "https://www.researchgate.net/profile/AymenGhauri",
    scholar: "https://scholar.google.com.pk/citations?user=ooyL1b4AAAAJ",
    publons: "https://publons.com/researcher/4849405/aymen-owais-ghauri/",
    scopus: "https://www.scopus.com/authid/detail.uri?authorId=57202192988",
    facebook: "",
    instagram: "",
    youtube: "",
    tiktok: "",
  },
  announcement: { en: "", ur: "", active: false },
};

export type Settings = typeof settings;

export const socialNames: Record<keyof Settings["socials"], string> = {
  linkedin: "LinkedIn",
  researchgate: "ResearchGate",
  scholar: "Google Scholar",
  publons: "Publons",
  scopus: "Scopus",
  facebook: "Facebook",
  instagram: "Instagram",
  youtube: "YouTube",
  tiktok: "TikTok",
};

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** FR-04: chat link with a pre-filled message. Pass the number from siteSettings(); without one, wa.me opens the contact picker. */
export function whatsappLink(message: string, number: string) {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

/** Main navigation, in the brief's order (Part 4). */
export const navKeys = [
  ["", "home"],
  ["/about", "about"],
  ["/departments", "departments"],
  ["/research", "research"],
  ["/academy", "academy"],
  ["/wellness", "wellness"],
  ["/collaborations", "collaborations"],
  ["/patient-resources", "patientResources"],
  ["/news", "news"],
  ["/contact", "contact"],
] as const;

/** Policy pages (Part 7, page 12), linked from the footer and listed in the sitemap. */
export const legalKeys = [
  ["/privacy-policy", "privacy"],
  ["/disclaimer", "disclaimer"],
  ["/terms", "terms"],
  ["/patient-rights", "patientRights"],
  ["/appointment-policy", "appointmentPolicy"],
  ["/research-ethics", "researchEthics"],
  ["/cookie-policy", "cookies"],
] as const;

export type NavKey = (typeof navKeys)[number][1];
