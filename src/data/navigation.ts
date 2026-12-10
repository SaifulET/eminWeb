import type { TranslationSchema } from "@/data/translations";

export interface PrimaryNavLink {
  id: string;
  name: string;
  href: string;
  isEmergency?: boolean;
}

/**
 * Centralized primary navigation order used by both desktop and mobile menus.
 * Preserves the relative sequence from the client's reference while integrating
 * the confirmed "Notfall" and "Verbesserung, Bewertung & FAQ" categories.
 */
export function getPrimaryNavLinks(t: TranslationSchema): PrimaryNavLink[] {
  return [
    { id: "home", name: t.nav.home, href: "/" },
    { id: "emergency", name: t.nav.feed, href: "/feed", isEmergency: true },
    { id: "services", name: t.nav.services, href: "/services" },
    { id: "marketplace", name: t.nav.marketplace, href: "/marketplace" },
    { id: "subscription", name: t.nav.subscription, href: "/subscription" },
    { id: "feedbackFaq", name: t.nav.feedbackFaq, href: "/feedback" },
    { id: "about", name: t.nav.about, href: "/about" },
  ];
}
