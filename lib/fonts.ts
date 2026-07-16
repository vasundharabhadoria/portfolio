import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";

/**
 * Typography
 * ---------------------------------------------------------------------------
 * The original design reference used Clash Display + General Sans (Fontshare).
 * Those faces are not distributable via next/font/google, and self-hosting
 * them requires downloading licensed files into public/fonts — an extra
 * manual step that would break a zero-config `npm install && npm run dev`.
 *
 * To keep the repo runnable out of the box, this uses the closest
 * zero-setup Google Fonts equivalents with the same character:
 *   - Bricolage Grotesque: geometric, editorial display face -> Clash Display
 *   - Plus Jakarta Sans: warm humanist sans, similar proportions -> General Sans
 *
 * To use the exact original faces instead, download the .woff2 files from
 * https://www.fontshare.com, place them in public/fonts/, and swap this file
 * for a `next/font/local` config (see git history / README "Fonts" section
 * for the exact snippet).
 * ---------------------------------------------------------------------------
 */

export const fontDisplay = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

export const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});
