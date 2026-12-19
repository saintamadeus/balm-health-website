/**
 * Everything a page in src/pages/ needs. Each page file looks like this:
 *
 *   import { page, icon, phone } from "../build/page.js";
 *
 *   export default page({
 *     title: "Contact Us | The Balm Health Initiative",
 *     description: "One sentence for Google and link previews.",
 *     nav: "contact",
 *     body: `<main id="main"> ... ${icon("phone")} ${phone} ... </main>`,
 *   });
 *
 * TypeScript checks the names: a wrong icon, scene, colour or menu item is an error
 * before the site is even built.
 */
import { EMAIL, FACEBOOK, INSTAGRAM, PHONE, PHONE_TEL, whatsappLink } from "./config.js";
import { icon, type IconName } from "./icons.js";

export { icon } from "./icons.js";
export { scene } from "./scenes.js";

/** Which menu item a page highlights (see NAV in config.ts), or a page type with no menu item. */
export type Nav =
  | "home" | "help" | "about" | "programs" | "stories" | "transparency" | "involved" | "contact"
  | "donate" | "legal" | "404";

export interface PageSource {
  title: string;
  description: string;
  nav: Nav;
  /** Leave out to let Google list the page. */
  robots?: "noindex, follow";
  /** Everything between the header and the footer. `<!-- notes -->` are removed from the public site. */
  body: string;
}

/** Declares a page. */
export function page(source: PageSource): PageSource {
  return source;
}

/* ---------- Contact details (set once in config.ts) ---------- */
export const phone = PHONE;
export const tel = `tel:${PHONE_TEL}`;
export const email = EMAIL;
export const mailto = `mailto:${EMAIL}`;

/** Links to our Facebook and Instagram pages, one per line. Empty if neither is set in config.ts. */
export function socialLinks(): string {
  const links = [
    FACEBOOK ? `<a href="${attr(FACEBOOK)}" rel="noopener">${icon("facebook")} Facebook</a>` : "",
    INSTAGRAM ? `<a href="${attr(INSTAGRAM)}" rel="noopener">${icon("instagram")} Instagram</a>` : "",
  ].filter(Boolean);
  return links.join("<br>");
}

/** A WhatsApp link, with a message already typed in if one is given. Safe to put inside href="". */
export function whatsapp(message = ""): string {
  return attr(whatsappLink(message));
}

/** Escapes text for use inside an HTML attribute. */
function attr(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

/* ---------- Placeholder art panels ---------- */
export type ArtColour = "green" | "coral" | "ochre" | "forest";

const ART_BG =
  '<svg class="art-bg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
  '<circle cx="330" cy="40" r="120" fill="#fff" fill-opacity=".18"/>' +
  '<circle cx="40" cy="280" r="150" fill="#fff" fill-opacity=".14"/>' +
  '<circle cx="200" cy="150" r="200" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.5"/>' +
  '<circle cx="200" cy="150" r="140" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="1.5"/>' +
  "</svg>";

/** A coloured placeholder panel with a big icon. Swap for a real <img> when photos exist. */
export function art(colour: ArtColour, iconName: IconName, label = ""): string {
  const lab = label ? `<span class="frame-label">${label}</span>` : "";
  return `<div class="art art-${colour}">${ART_BG}<span class="art-icon">${icon(iconName)}</span></div>${lab}`;
}
