import { Bricolage_Grotesque, Caveat, Manrope, Noto_Nastaliq_Urdu } from "next/font/google";

// Manrope (bold, geometric) for headings and text; Caveat only for one short handwritten accent; Noto Nastaliq for Urdu.
export const script = Caveat({ subsets: ["latin"], weight: ["600"], variable: "--font-caveat", display: "swap" });
export const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
export const nastaliq = Noto_Nastaliq_Urdu({ subsets: ["arabic"], weight: ["400", "600", "700"], variable: "--font-nastaliq", display: "swap" });
// Bricolage Grotesque: headings with a hand-cut, slightly irregular character (not a template sans), on the site and in the admin.
export const heading = Bricolage_Grotesque({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-heading", display: "swap" });
